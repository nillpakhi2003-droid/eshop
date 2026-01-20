import { createWorkflow, WorkflowResponse } from "@medusajs/workflows-sdk"
import {
  createVendorStep,
  createAuthIdentityStep,
  createVendorAdminStep,
  linkUserStep,
} from "./steps"

export type CreateVendorWorkflowInput = {
  handle: string
  name: string
  logo?: string
  email: string
  password: string
  first_name: string
  last_name: string
  metadata?: Record<string, any>
}

export const createVendorWorkflow = createWorkflow(
  "create-vendor-workflow",
  (input: CreateVendorWorkflowInput) => {
    // Step 1: Create the Vendor entity
    const vendor = createVendorStep({
      handle: input.handle,
      name: input.name,
      logo: input.logo,
      metadata: input.metadata,
    })

    // Step 2: Create the Auth Identity (email/password)
    const authIdentity = createAuthIdentityStep({
      email: input.email,
      password: input.password,
    })

    // Step 3: Create the Vendor Admin linked to the Vendor
    const vendorAdmin = createVendorAdminStep({
      email: input.email,
      first_name: input.first_name,
      last_name: input.last_name,
      vendor_id: vendor.id,
    })

    // Step 4: Link the Vendor Admin to the Auth Identity
    linkUserStep({
      vendor_admin_id: vendorAdmin.id,
      auth_identity_id: authIdentity.id,
    })

    return new WorkflowResponse({
      vendor,
      vendor_admin: vendorAdmin,
      auth_identity: authIdentity,
    })
  }
)
