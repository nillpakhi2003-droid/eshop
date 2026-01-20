import { SubscriberArgs, SubscriberConfig } from "@medusajs/medusa"
import { Modules } from "@medusajs/utils"
import { MARKETPLACE_MODULE } from "../modules/marketplace"

export default async function orderPlacedHandler({
  event: { data },
  container,
}: SubscriberArgs<{ id: string }>) {
  const remoteQuery = container.resolve("remoteQuery")
  const eventBusService = container.resolve("eventBus")
  const orderModuleService = container.resolve(Modules.ORDER)

  try {
    const orderId = data.id

    // Fetch the full order with items
    const order = await orderModuleService.retrieveOrder(orderId, {
      relations: ["items"],
    })

    if (!order || !order.items || order.items.length === 0) {
      return
    }

    // Map to store vendor assignments: { vendor_id: [items] }
    const vendorItemsMap = new Map<string, any[]>()

    // Iterate through each order item
    for (const item of order.items) {
      // Use remoteQuery to find the vendor linked to this product
      const query = remoteQuery({
        entryPoint: "vendor",
        fields: ["id", "name", "handle"],
        variables: {
          filters: {
            product_id: item.product_id,
          },
        },
      })

      const [vendor] = await query

      if (vendor) {
        // Group items by vendor_id
        if (!vendorItemsMap.has(vendor.id)) {
          vendorItemsMap.set(vendor.id, [])
        }
        vendorItemsMap.get(vendor.id)!.push(item)
      }
    }

    // For each vendor, create a fulfillment obligation and emit event
    for (const [vendorId, items] of vendorItemsMap.entries()) {
      // Mock logic: Create a "Child Order" or "Fulfillment" record
      // In production, you would create an actual fulfillment or vendor_order entity
      const vendorOrderPayload = {
        vendor_id: vendorId,
        order_id: orderId,
        items: items.map((item) => ({
          id: item.id,
          product_id: item.product_id,
          variant_id: item.variant_id,
          quantity: item.quantity,
          unit_price: item.unit_price,
          total: item.total,
        })),
        total_amount: items.reduce((sum, item) => sum + (item.total || 0), 0),
        created_at: new Date(),
      }

      // TODO: Persist this to a "vendor_orders" or "vendor_fulfillments" table
      // const marketplaceService = container.resolve(MARKETPLACE_MODULE)
      // await marketplaceService.createVendorOrder(vendorOrderPayload)

      // Emit custom event for vendor notification
      await eventBusService.emit("vendor.order_assigned", {
        vendor_id: vendorId,
        order_id: orderId,
        items: vendorOrderPayload.items,
        total_amount: vendorOrderPayload.total_amount,
      })

      console.log(`[Order Split] Assigned ${items.length} items to vendor ${vendorId}`)
    }
  } catch (error) {
    console.error("[Order Placed Subscriber] Error processing order:", error)
  }
}

export const config: SubscriberConfig = {
  event: "order.placed",
}
