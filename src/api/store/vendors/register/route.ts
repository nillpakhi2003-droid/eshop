import { MedusaRequest, MedusaResponse } from "@medusajs/medusa"
import { createVendorWorkflow } from "../../../../workflows/marketplace"

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  try {
    const { handle, name, logo, email, password, first_name, last_name, metadata } = req.body

    // Validate required fields
    if (!handle || !name || !email || !password || !first_name || !last_name) {
      return res.status(400).json({
        message: "Missing required fields: handle, name, email, password, first_name, last_name",
      })
    }

    // Execute the vendor creation workflow
    const { result } = await createVendorWorkflow(req.scope).run({
      input: {
        handle,
        name,
        logo,
        email,
        password,
        first_name,
        last_name,
        metadata,
      },
    })

    return res.status(201).json({
      vendor: result.vendor,
      message: "Vendor registration successful. Your account is pending approval.",
    })
  } catch (error: any) {
    console.error("[Vendor Registration] Error:", error)

    // Handle specific error cases
    if (error.message?.includes("unique") || error.message?.includes("duplicate")) {
      return res.status(409).json({
        message: "A vendor with this handle or email already exists",
      })
    }

    return res.status(500).json({
      message: "Failed to register vendor",
      error: error.message,
    })
  }
}
