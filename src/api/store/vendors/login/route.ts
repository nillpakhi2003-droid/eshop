import { MedusaRequest, MedusaResponse } from "@medusajs/medusa"
import { Modules } from "@medusajs/utils"

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      })
    }

    const authModuleService = req.scope.resolve(Modules.AUTH)

    // Authenticate the user
    const authIdentity = await authModuleService.authenticate("emailpass", {
      entity_id: email,
      body: { password },
    })

    if (!authIdentity || !authIdentity.success) {
      return res.status(401).json({
        message: "Invalid email or password",
      })
    }

    // Use remoteQuery to find the vendor associated with this auth identity
    const remoteQuery = req.scope.resolve("remoteQuery")

    const query = remoteQuery({
      entryPoint: "vendor_admin",
      fields: ["id", "email", "first_name", "last_name", "vendor_id", "vendor.*"],
      variables: {
        filters: {
          auth_identity_id: authIdentity.auth_identity.id,
        },
      },
    })

    const [vendorAdmin] = await query

    if (!vendorAdmin) {
      return res.status(404).json({
        message: "Vendor account not found",
      })
    }

    // Check if vendor is active
    if (vendorAdmin.vendor?.status !== "active") {
      return res.status(403).json({
        message: "Vendor account is not active. Please contact support.",
        status: vendorAdmin.vendor?.status || "pending",
      })
    }

    // Generate JWT token
    const jwtService = req.scope.resolve("jwtService")
    const token = jwtService.generate({
      auth_identity_id: authIdentity.auth_identity.id,
      vendor_id: vendorAdmin.vendor_id,
      vendor_admin_id: vendorAdmin.id,
    })

    return res.status(200).json({
      token,
      vendor: {
        id: vendorAdmin.vendor.id,
        handle: vendorAdmin.vendor.handle,
        name: vendorAdmin.vendor.name,
        status: vendorAdmin.vendor.status,
      },
      admin: {
        id: vendorAdmin.id,
        email: vendorAdmin.email,
        first_name: vendorAdmin.first_name,
        last_name: vendorAdmin.last_name,
      },
    })
  } catch (error: any) {
    console.error("[Vendor Login] Error:", error)

    return res.status(500).json({
      message: "Login failed",
      error: error.message,
    })
  }
}
