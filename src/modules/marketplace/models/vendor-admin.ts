import { model } from "@medusajs/utils"
import Vendor from "./vendor"

const VendorAdmin = model.define("vendor_admin", {
  id: model.id().primaryKey(),
  email: model.text().unique(),
  first_name: model.text(),
  last_name: model.text(),
  vendor_id: model.text(),
  telegram_chat_id: model.text().nullable(),
  vendor: model.belongsTo(() => Vendor, {
    mappedBy: "vendor_id",
  }),
  created_at: model.dateTime().default("now"),
  updated_at: model.dateTime().default("now"),
})

export default VendorAdmin
