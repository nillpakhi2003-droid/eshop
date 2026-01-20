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

    // Query the specific product and verify ownership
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
        "options.*",
        "tags.*",
        "metadata",
        "created_at",
        "updated_at",
      ],
      variables: {
        filters: {
          id: id,
          vendor_id: vendorId, // Ensure vendor owns this product
        },
      },
    })

    const [product] = await query

    if (!product) {
      return res.status(404).json({
        message: "Product not found or you don't have access to it",
      })
    }

    return res.status(200).json({ product })
  } catch (error: any) {
    console.error("[Get Vendor Product] Error:", error)

    return res.status(500).json({
      message: "Failed to fetch product",
      error: error.message,
    })
  }
}

export async function PUT(
  req: MedusaRequest,
  res: MedusaResponse
) {
  try {
    const vendorId = req.scope.vendor_id
    const { id } = req.params
    const updateData = req.body

    if (!vendorId) {
      return res.status(401).json({ message: "Unauthorized" })
    }

    const productModuleService = req.scope.resolve(Modules.PRODUCT)
    const remoteQuery = req.scope.resolve("remoteQuery")

    // First verify ownership
    const verifyQuery = remoteQuery({
      entryPoint: "product",
      fields: ["id"],
      variables: {
        filters: {
          id: id,
          vendor_id: vendorId,
        },
      },
    })

    const [existingProduct] = await verifyQuery

    if (!existingProduct) {
      return res.status(404).json({
        message: "Product not found or you don't have access to it",
      })
    }

    // Update the product
    const updatedProduct = await productModuleService.updateProducts(id, updateData)

    return res.status(200).json({
      product: updatedProduct,
      message: "Product updated successfully",
    })
  } catch (error: any) {
    console.error("[Update Vendor Product] Error:", error)

    return res.status(500).json({
      message: "Failed to update product",
      error: error.message,
    })
  }
}

export async function DELETE(
  req: MedusaRequest,
  res: MedusaResponse
) {
  try {
    const vendorId = req.scope.vendor_id
    const { id } = req.params

    if (!vendorId) {
      return res.status(401).json({ message: "Unauthorized" })
    }

    const productModuleService = req.scope.resolve(Modules.PRODUCT)
    const remoteQuery = req.scope.resolve("remoteQuery")

    // Verify ownership
    const verifyQuery = remoteQuery({
      entryPoint: "product",
      fields: ["id"],
      variables: {
        filters: {
          id: id,
          vendor_id: vendorId,
        },
      },
    })

    const [existingProduct] = await verifyQuery

    if (!existingProduct) {
      return res.status(404).json({
        message: "Product not found or you don't have access to it",
      })
    }

    // Delete the product
    await productModuleService.deleteProducts(id)

    return res.status(200).json({
      message: "Product deleted successfully",
    })
  } catch (error: any) {
    console.error("[Delete Vendor Product] Error:", error)

    return res.status(500).json({
      message: "Failed to delete product",
      error: error.message,
    })
  }
}
