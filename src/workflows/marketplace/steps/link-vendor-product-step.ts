import { createStep, StepResponse } from "@medusajs/workflows-sdk"
import { MARKETPLACE_MODULE } from "../../../modules/marketplace"
import { Modules } from "@medusajs/utils"

export type LinkVendorProductInput = {
  vendor_id: string
  product_id: string
}

export const linkVendorProductStep = createStep(
  "link-vendor-product-step",
  async (input: LinkVendorProductInput, { container }) => {
    const remoteLink = container.resolve("remoteLink")

    await remoteLink.create({
      [MARKETPLACE_MODULE]: {
        vendor_id: input.vendor_id,
      },
      [Modules.PRODUCT]: {
        product_id: input.product_id,
      },
    })

    return new StepResponse({ success: true }, input)
  },
  async (linkData, { container }) => {
    if (!linkData) return

    const remoteLink = container.resolve("remoteLink")

    await remoteLink.dismiss({
      [MARKETPLACE_MODULE]: {
        vendor_id: linkData.vendor_id,
      },
      [Modules.PRODUCT]: {
        product_id: linkData.product_id,
      },
    })
  }
)
