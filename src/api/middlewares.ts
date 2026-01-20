import { defineMiddlewares } from "@medusajs/medusa"
import { vendorAuthMiddleware } from "./vendor-auth"

export default defineMiddlewares({
  routes: [
    {
      matcher: "/store/vendors/*",
      middlewares: [vendorAuthMiddleware],
    },
  ],
})
