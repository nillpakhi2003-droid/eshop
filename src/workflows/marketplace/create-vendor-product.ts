import { createWorkflow, WorkflowResponse } from "@medusajs/workflows-sdk"
import { createProductsWorkflow } from "@medusajs/core-flows"
import { linkVendorProductStep } from "./steps/link-vendor-product-step"
import { CreateProductDTO } from "@medusajs/types"

export type CreateVendorProductWorkflowInput = {
  product: CreateProductDTO
  vendor_id: string
}

export const createVendorProductWorkflow = createWorkflow(
  "create-vendor-product-workflow",
  (input: CreateVendorProductWorkflowInput) => {
    // Step 1: Create the product using the core Medusa workflow
    const products = createProductsWorkflow.runAsStep({
      input: {
        products: [input.product],
      },
    })

    // Step 2: Link the newly created product to the vendor
    linkVendorProductStep({
      vendor_id: input.vendor_id,
      product_id: products[0].id,
    })

    return new WorkflowResponse({
      product: products[0],
      vendor_id: input.vendor_id,
    })
  }
)
