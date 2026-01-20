import { createStep, StepResponse } from "@medusajs/workflows-sdk"
import { Modules } from "@medusajs/utils"

export type CreateAuthIdentityInput = {
  email: string
  password: string
}

export const createAuthIdentityStep = createStep(
  "create-auth-identity-step",
  async (input: CreateAuthIdentityInput, { container }) => {
    const authModuleService = container.resolve(Modules.AUTH)

    const authIdentity = await authModuleService.createAuthIdentities({
      provider: "emailpass",
      entity_id: input.email,
      provider_metadata: {
        password: input.password,
      },
    })

    return new StepResponse(authIdentity, authIdentity.id)
  },
  async (authIdentityId, { container }) => {
    if (!authIdentityId) return

    const authModuleService = container.resolve(Modules.AUTH)
    await authModuleService.deleteAuthIdentities(authIdentityId)
  }
)
