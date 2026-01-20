import { MedusaRequest, MedusaResponse } from "@medusajs/medusa"
import { createVendorProductWorkflow } from "../../../../../workflows/marketplace"

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  try {
    const vendorId = req.scope.vendor_id

    if (!vendorId) {
      return res.status(401).json({ message: "Unauthorized" })
    }

    const productData = req.body

    // Validate required fields
    if (!productData.title) {
      return res.status(400).json({
        message: "Product title is required",
      })
    }

    // Execute the vendor product creation workflow
    const { result } = await createVendorProductWorkflow(req.scope).run({
      input: {
        product: productData,
        vendor_id: vendorId, // Force vendor_id from session, not from body
      },
    })

    return res.status(201).json({
      product: result.product,
      message: "Product created successfully",
    })
  } catch (error: any) {
    console.error("[Create Vendor Product] Error:", error)

    return res.status(500).json({
      message: "Failed to create product",
      error: error.message,
    })
  }
}
