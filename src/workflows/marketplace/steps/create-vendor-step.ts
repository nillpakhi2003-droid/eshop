import { createStep, StepResponse } from "@medusajs/workflows-sdk"
import { MARKETPLACE_MODULE } from "../../../modules/marketplace"

export type CreateVendorInput = {
  handle: string
  name: string
  logo?: string
  metadata?: Record<string, any>
}

export const createVendorStep = createStep(
  "create-vendor-step",
  async (input: CreateVendorInput, { container }) => {
    const marketplaceModuleService = container.resolve(MARKETPLACE_MODULE)

    const vendor = await marketplaceModuleService.createVendors(input)

    return new StepResponse(vendor, vendor.id)
  },
  async (vendorId, { container }) => {
    if (!vendorId) return

    const marketplaceModuleService = container.resolve(MARKETPLACE_MODULE)
    await marketplaceModuleService.deleteVendors(vendorId)
  }
)
