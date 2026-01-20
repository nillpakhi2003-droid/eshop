import { defineLink } from "@medusajs/utils"
import { MARKETPLACE_MODULE } from "../modules/marketplace"
import OrderModule from "@medusajs/order"

export default defineLink(
  {
    linkable: MARKETPLACE_MODULE,
    entity: "vendor",
  },
  {
    linkable: OrderModule.linkable.order,
  }
)
