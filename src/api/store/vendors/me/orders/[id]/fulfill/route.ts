import { MedusaRequest, MedusaResponse } from "@medusajs/medusa"
import { Modules } from "@medusajs/utils"

export async function POST(
  req: MedusaRequest,
  res: MedusaResponse
) {
  try {
    const vendorId = req.scope.vendor_id
    const { id } = req.params

    if (!vendorId) {
      return res.status(401).json({ message: "Unauthorized" })
    }

    const orderModuleService = req.scope.resolve(Modules.ORDER)
    const remoteQuery = req.scope.resolve("remoteQuery")
    const eventBusService = req.scope.resolve("eventBus")

    // Verify order contains vendor's items
    const orderQuery = remoteQuery({
      entryPoint: "order",
      fields: ["id", "status", "items.*"],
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

    // Get vendor's items from this order
    const vendorItemIds = []
    for (const item of order.items) {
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
        vendorItemIds.push(item.id)
      }
    }

    if (vendorItemIds.length === 0) {
      return res.status(403).json({
        message: "You don't have items in this order",
      })
    }

    // Create fulfillment for vendor's items
    const fulfillment = await orderModuleService.createFulfillment({
      order_id: id,
      items: vendorItemIds.map((itemId) => ({
        id: itemId,
        quantity: 1, // TODO: Get actual quantity
      })),
    })

    // Emit fulfillment event
    await eventBusService.emit("vendor.order_fulfilled", {
      vendor_id: vendorId,
      order_id: id,
      fulfillment_id: fulfillment.id,
      item_ids: vendorItemIds,
    })

    return res.status(200).json({
      fulfillment,
      message: "Order items marked as fulfilled",
    })
  } catch (error: any) {
    console.error("[Fulfill Vendor Order] Error:", error)

    return res.status(500).json({
      message: "Failed to fulfill order",
      error: error.message,
    })
  }
}
