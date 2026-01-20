import { MedusaRequest, MedusaResponse } from "@medusajs/medusa"
import { Modules } from "@medusajs/utils"

export async function GET(
  req: MedusaRequest,
  res: MedusaResponse
) {
  try {
    const vendorId = req.scope.vendor_id
    const { id } = req.params

    if (!vendorId) {
      return res.status(401).json({ message: "Unauthorized" })
    }

    const remoteQuery = req.scope.resolve("remoteQuery")

    // Query the order and verify it contains vendor's products
    const orderQuery = remoteQuery({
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
        "fulfillments.*",
        "created_at",
        "updated_at",
      ],
      variables: {
        filters: {
          id: id,
        },
      },
    })

    const [order] = await orderQuery

    if (!order) {
      return res.status(404).json({ message: "Order not found" })
    }

    // Filter items to only show vendor's products
    const vendorItems = []
    for (const item of order.items) {
      const productQuery = remoteQuery({
        entryPoint: "product",
        fields: ["id", "title", "thumbnail"],
        variables: {
          filters: {
            id: item.product_id,
            vendor_id: vendorId,
          },
        },
      })

      const [product] = await productQuery
      if (product) {
        vendorItems.push({
          ...item,
          product,
        })
      }
    }

    if (vendorItems.length === 0) {
      return res.status(403).json({
        message: "You don't have access to this order",
      })
    }

    return res.status(200).json({
      order: {
        ...order,
        items: vendorItems,
        vendor_total: vendorItems.reduce((sum, item) => sum + (item.total || 0), 0),
      },
    })
  } catch (error: any) {
    console.error("[Get Vendor Order] Error:", error)

    return res.status(500).json({
      message: "Failed to fetch order",
      error: error.message,
    })
  }
}
