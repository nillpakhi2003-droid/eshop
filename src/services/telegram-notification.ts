interface OrderItem {
  id: string
  product_id: string
  quantity: number
  unit_price: number
  total: number
}

interface OrderDetails {
  order_id: string
  items: OrderItem[]
  total_amount: number
  vendor_id: string
}

export class TelegramNotificationService {
  private botToken: string
  private apiUrl: string

  constructor() {
    this.botToken = process.env.TELEGRAM_BOT_TOKEN || ""
    this.apiUrl = `https://api.telegram.org/bot${this.botToken}`

    if (!this.botToken) {
      console.warn("[TelegramNotificationService] Bot token not configured")
    }
  }

  /**
   * Send order notification to vendor via Telegram
   * @param chatId - Vendor's Telegram chat ID
   * @param orderDetails - Order information
   */
  async sendOrderNotification(
    chatId: string,
    orderDetails: OrderDetails
  ): Promise<boolean> {
    try {
      if (!this.botToken) {
        throw new Error("Telegram bot token not configured")
      }

      const message = this.formatOrderMessage(orderDetails)

      const response = await fetch(`${this.apiUrl}/sendMessage`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: "Markdown",
        }),
      })

      const data = await response.json()

      if (!response.ok || !data.ok) {
        throw new Error(
          `Telegram API error: ${data.description || "Unknown error"}`
        )
      }

      console.log(
        `[Telegram] Order notification sent to chat ${chatId} for order ${orderDetails.order_id}`
      )

      return true
    } catch (error) {
      console.error("[TelegramNotificationService] Failed to send notification:", error)
      return false
    }
  }

  /**
   * Format order details into a readable Telegram message
   */
  private formatOrderMessage(orderDetails: OrderDetails): string {
    const { order_id, items, total_amount } = orderDetails

    const itemsList = items
      .map((item, index) => {
        return `${index + 1}. Product ID: ${item.product_id} - Qty: ${item.quantity} - $${item.total.toFixed(2)}`
      })
      .join("\n")

    return `
🎉 *New Order Received!*

📦 *Order ID:* #${order_id}
📋 *Items:*
${itemsList}

💰 *Total Amount:* $${total_amount.toFixed(2)}

⚡ Please fulfill this order as soon as possible.
    `.trim()
  }

  /**
   * Send a generic message to a chat
   * @param chatId - Telegram chat ID
   * @param message - Message text
   */
  async sendMessage(chatId: string, message: string): Promise<boolean> {
    try {
      if (!this.botToken) {
        throw new Error("Telegram bot token not configured")
      }

      const response = await fetch(`${this.apiUrl}/sendMessage`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: "Markdown",
        }),
      })

      const data = await response.json()

      if (!response.ok || !data.ok) {
        throw new Error(
          `Telegram API error: ${data.description || "Unknown error"}`
        )
      }

      return true
    } catch (error) {
      console.error("[TelegramNotificationService] Failed to send message:", error)
      return false
    }
  }

  /**
   * Verify if a chat ID is valid by sending a test message
   * @param chatId - Telegram chat ID to verify
   */
  async verifyChatId(chatId: string): Promise<boolean> {
    try {
      const response = await fetch(`${this.apiUrl}/getChat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
        }),
      })

      const data = await response.json()
      return response.ok && data.ok
    } catch (error) {
      console.error("[TelegramNotificationService] Chat verification failed:", error)
      return false
    }
  }
}

// Export singleton instance
export const telegramService = new TelegramNotificationService()
