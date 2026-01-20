import { model } from "@medusajs/utils"

export enum VendorStatus {
  PENDING = "pending",
  ACTIVE = "active",
  SUSPENDED = "suspended",
}

const Vendor = model.define("vendor", {
  id: model.id().primaryKey(),
  handle: model.text().unique().index(),
  name: model.text(),
  logo: model.text().nullable(),
  status: model.enum(VendorStatus).default(VendorStatus.PENDING),
  metadata: model.json().nullable(),
  created_at: model.dateTime().default("now"),
  updated_at: model.dateTime().default("now"),
})

export default Vendor
