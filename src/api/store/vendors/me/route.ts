import { MedusaRequest, MedusaResponse } from "@medusajs/medusa"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  try {
    // Vendor ID is already injected by the vendorAuthMiddleware
    const vendorId = req.scope.vendor_id
    const vendor = req.scope.vendor
    const vendorAdminId = req.scope.vendor_admin_id

    if (!vendorId) {
      return res.status(401).json({
        message: "Unauthorized",
      })
    }

    const remoteQuery = req.scope.resolve("remoteQuery")

    // Get vendor admin details
    const adminQuery = remoteQuery({
      entryPoint: "vendor_admin",
      fields: ["id", "email", "first_name", "last_name", "created_at"],
      variables: {
        filters: {
          id: vendorAdminId,
        },
      },
    })

    const [vendorAdmin] = await adminQuery

    return res.status(200).json({
      vendor: {
        id: vendor.id,
        handle: vendor.handle,
        name: vendor.name,
        logo: vendor.logo,
        status: vendor.status,
        metadata: vendor.metadata,
        created_at: vendor.created_at,
      },
      admin: vendorAdmin,
    })
  } catch (error: any) {
    console.error("[Get Vendor Me] Error:", error)

    return res.status(500).json({
      message: "Failed to fetch vendor details",
      error: error.message,
    })
  }
}
