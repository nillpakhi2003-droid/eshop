import { MedusaRequest, MedusaResponse } from "@medusajs/medusa"
import { Modules } from "@medusajs/utils"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  try {
    const vendorId = req.scope.vendor_id

    if (!vendorId) {
      return res.status(401).json({ message: "Unauthorized" })
    }

    const remoteQuery = req.scope.resolve("remoteQuery")

    // Query products linked to this vendor
    const query = remoteQuery({
      entryPoint: "product",
      fields: [
        "id",
        "title",
        "handle",
        "description",
        "status",
        "thumbnail",
        "images.*",
        "variants.*",
        "created_at",
        "updated_at",
      ],
      variables: {
        filters: {
          vendor_id: vendorId,
        },
      },
    })

    const products = await query

    return res.status(200).json({
      products,
      count: products.length,
    })
  } catch (error: any) {
    console.error("[Get Vendor Products] Error:", error)

    return res.status(500).json({
      message: "Failed to fetch products",
      error: error.message,
    })
  }
}
