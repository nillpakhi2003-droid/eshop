import { SubscriberArgs, SubscriberConfig } from "@medusajs/medusa"
import { MARKETPLACE_MODULE } from "../modules/marketplace"
import { telegramService } from "../services"

type VendorOrderAssignedData = {
  vendor_id: string
  order_id: string
  items: Array<{
    id: string
    product_id: string
    variant_id?: string
    quantity: number
    unit_price: number
    total: number
  }>
  total_amount: number
}

export default async function vendorOrderAssignedHandler({
  event: { data },
  container,
}: SubscriberArgs<VendorOrderAssignedData>) {
  const remoteQuery = container.resolve("remoteQuery")

  try {
    const { vendor_id, order_id, items, total_amount } = data

    console.log(`[Vendor Order Assigned] Processing notification for vendor ${vendor_id}`)

    // Fetch the vendor admin to get their Telegram chat ID
    const query = remoteQuery({
      entryPoint: "vendor_admin",
      fields: ["id", "first_name", "telegram_chat_id"],
      variables: {
        filters: {
          vendor_id: vendor_id,
        },
      },
    })

    const [vendorAdmin] = await query

    if (!vendorAdmin) {
      console.warn(`[Vendor Order Assigned] No admin found for vendor ${vendor_id}`)
      return
    }

    // Send Telegram notification if chat ID is configured
    if (vendorAdmin.telegram_chat_id) {
      const success = await telegramService.sendOrderNotification(
        vendorAdmin.telegram_chat_id,
        {
          order_id,
          items,
          total_amount,
          vendor_id,
        }
      )

      if (success) {
        console.log(
          `[Vendor Order Assigned] Telegram notification sent to ${vendorAdmin.first_name}`
        )
      } else {
        console.error(
          `[Vendor Order Assigned] Failed to send Telegram notification to vendor ${vendor_id}`
        )
      }
    } else {
      console.log(
        `[Vendor Order Assigned] No Telegram chat ID configured for vendor ${vendor_id}`
      )
    }

    // TODO: Send email notification as fallback
    // TODO: Send SMS notification if configured

  } catch (error) {
    console.error("[Vendor Order Assigned] Error processing notification:", error)
  }
}

export const config: SubscriberConfig = {
  event: "vendor.order_assigned",
}
