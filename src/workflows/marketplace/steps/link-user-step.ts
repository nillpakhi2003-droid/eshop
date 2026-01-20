import { createStep, StepResponse } from "@medusajs/workflows-sdk"
import { Modules } from "@medusajs/utils"
import { MARKETPLACE_MODULE } from "../../../modules/marketplace"

export type LinkUserInput = {
  vendor_admin_id: string
  auth_identity_id: string
}

export const linkUserStep = createStep(
  "link-user-step",
  async (input: LinkUserInput, { container }) => {
    const remoteLink = container.resolve("remoteLink")

    await remoteLink.create({
      [MARKETPLACE_MODULE]: {
        vendor_admin_id: input.vendor_admin_id,
      },
      [Modules.AUTH]: {
        auth_identity_id: input.auth_identity_id,
      },
    })

    return new StepResponse({ success: true }, input)
  },
  async (linkData, { container }) => {
    if (!linkData) return

    const remoteLink = container.resolve("remoteLink")

    await remoteLink.dismiss({
      [MARKETPLACE_MODULE]: {
        vendor_admin_id: linkData.vendor_admin_id,
      },
      [Modules.AUTH]: {
        auth_identity_id: linkData.auth_identity_id,
      },
    })
  }
)
