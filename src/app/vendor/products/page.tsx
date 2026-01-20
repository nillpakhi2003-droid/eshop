import DashboardLayout from "@/components/layouts/dashboard-layout"
import VendorProductsTable from "@/components/vendor/products-table"

export default function VendorProductsPage() {
  return (
    <DashboardLayout>
      <VendorProductsTable />
    </DashboardLayout>
  )
}
