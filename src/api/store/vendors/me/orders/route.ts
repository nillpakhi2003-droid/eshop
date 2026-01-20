import { MedusaRequest, MedusaResponse } from "@medusajs/medusa"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  try {
    const vendorId = req.scope.vendor_id

    if (!vendorId) {
      return res.status(401).json({ message: "Unauthorized" })
    }

    const remoteQuery = req.scope.resolve("remoteQuery")
    const { status, limit = 20, offset = 0 } = req.query

    // Query orders linked to this vendor
    const filters: any = {
      vendor_id: vendorId,
    }

    if (status) {
      filters.status = status
    }

    const query = remoteQuery({
      entryPoint: "order",
      fields: [
        "id",
        "status",
        "display_id",
        "email",
        "currency_code",
        "total",
        "subtotal",
        "tax_total",
        "shipping_total",
        "items.*",
        "shipping_address.*",
        "billing_address.*",
        "created_at",
        "updated_at",
      ],
      variables: {
        filters,
        skip: Number(offset),
        take: Number(limit),
      },
    })

    const orders = await query

    // Filter items to only show those belonging to this vendor
    const vendorOrders = await Promise.all(
      orders.map(async (order: any) => {
        // Get vendor's items from this order
        const vendorItemsQuery = remoteQuery({
          entryPoint: "order_item",
          fields: ["id", "product_id", "quantity", "unit_price", "total"],
          variables: {
            filters: {
              order_id: order.id,
            },
          },
        })

        const allItems = await vendorItemsQuery

        // Filter to only vendor's products
        const vendorItems = []
        for (const item of allItems) {
          const productQuery = remoteQuery({
            entryPoint: "product",
            fields: ["id"],
            variables: {
              filters: {
                id: item.product_id,
                vendor_id: vendorId,
              },
            },
          })

          const [product] = await productQuery
          if (product) {
            vendorItems.push(item)
          }
        }

        return {
          ...order,
          items: vendorItems,
          vendor_total: vendorItems.reduce((sum: number, item: any) => sum + (item.total || 0), 0),
        }
      })
    )

    return res.status(200).json({
      orders: vendorOrders,
      count: vendorOrders.length,
      limit: Number(limit),
      offset: Number(offset),
    })
  } catch (error: any) {
    console.error("[Get Vendor Orders] Error:", error)

    return res.status(500).json({
      message: "Failed to fetch orders",
      error: error.message,
    })
  }
}
