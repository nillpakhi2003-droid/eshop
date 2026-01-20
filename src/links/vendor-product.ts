import { defineLink } from "@medusajs/utils"
import { MARKETPLACE_MODULE } from "../modules/marketplace"
import ProductModule from "@medusajs/product"

export default defineLink(
  {
    linkable: MARKETPLACE_MODULE,
    entity: "vendor",
  },
  {
    linkable: ProductModule.linkable.product,
  }
)
