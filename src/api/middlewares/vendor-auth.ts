import { MedusaRequest, MedusaResponse } from "@medusajs/medusa"
import { MedusaError } from "@medusajs/utils"
import { MARKETPLACE_MODULE } from "../../modules/marketplace"

export async function vendorAuthMiddleware(
  req: MedusaRequest,
  res: MedusaResponse,
  next: () => void
) {
  try {
    // Get the authenticated user from the request context
    const authUserId = req.auth_context?.auth_identity_id

    if (!authUserId) {
      throw new MedusaError(
        MedusaError.Types.UNAUTHORIZED,
        "Authentication required"
      )
    }

    // Use remoteQuery to find the VendorAdmin linked to this AuthIdentity
    const remoteQuery = req.scope.resolve("remoteQuery")

    const query = remoteQuery({
      entryPoint: "vendor_admin",
      fields: ["id", "vendor_id", "vendor.*"],
      variables: {
        filters: {
          auth_identity_id: authUserId,
        },
      },
    })

    const [vendorAdmin] = await query

    if (!vendorAdmin || !vendorAdmin.vendor_id) {
      throw new MedusaError(
        MedusaError.Types.UNAUTHORIZED,
        "Vendor account not found"
      )
    }

    // Inject vendor context into request scope
    req.scope.vendor_id = vendorAdmin.vendor_id
    req.scope.vendor = vendorAdmin.vendor
    req.scope.vendor_admin_id = vendorAdmin.id

    next()
  } catch (error) {
    if (error instanceof MedusaError) {
      return res.status(error.type === "unauthorized" ? 401 : 400).json({
        message: error.message,
      })
    }

    return res.status(401).json({
      message: "Unauthorized",
    })
  }
}
