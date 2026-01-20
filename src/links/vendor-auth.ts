import { defineLink } from "@medusajs/utils"
import { MARKETPLACE_MODULE } from "../modules/marketplace"
import AuthModule from "@medusajs/auth"

export default defineLink(
  {
    linkable: MARKETPLACE_MODULE,
    entity: "vendor_admin",
  },
  {
    linkable: AuthModule.linkable.authIdentity,
  }
)
