import { createStep, StepResponse } from "@medusajs/workflows-sdk"
import { MARKETPLACE_MODULE } from "../../../modules/marketplace"

export type CreateVendorAdminInput = {
  email: string
  first_name: string
  last_name: string
  vendor_id: string
}

export const createVendorAdminStep = createStep(
  "create-vendor-admin-step",
  async (input: CreateVendorAdminInput, { container }) => {
    const marketplaceModuleService = container.resolve(MARKETPLACE_MODULE)

    const vendorAdmin = await marketplaceModuleService.createVendorAdmins(input)

    return new StepResponse(vendorAdmin, vendorAdmin.id)
  },
  async (vendorAdminId, { container }) => {
    if (!vendorAdminId) return

    const marketplaceModuleService = container.resolve(MARKETPLACE_MODULE)
    await marketplaceModuleService.deleteVendorAdmins(vendorAdminId)
  }
)
