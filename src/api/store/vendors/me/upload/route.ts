import { MedusaRequest, MedusaResponse } from "@medusajs/medusa"
import { Modules } from "@medusajs/utils"

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  try {
    const vendorId = req.scope.vendor_id

    if (!vendorId) {
      return res.status(401).json({ message: "Unauthorized" })
    }

    const fileModuleService = req.scope.resolve(Modules.FILE)
    
    // Handle file upload
    const files = req.files as Express.Multer.File[]

    if (!files || files.length === 0) {
      return res.status(400).json({
        message: "No file uploaded",
      })
    }

    const uploadedFiles = await Promise.all(
      files.map(async (file) => {
        const result = await fileModuleService.upload(file)
        return result
      })
    )

    return res.status(200).json({
      files: uploadedFiles,
      message: "Files uploaded successfully",
    })
  } catch (error: any) {
    console.error("[Upload Image] Error:", error)

    return res.status(500).json({
      message: "Failed to upload image",
      error: error.message,
    })
  }
}
