import DashboardLayout from "@/components/layouts/dashboard-layout"

export default function VendorDashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Dashboard
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Welcome to your vendor dashboard
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-600">Total Orders</p>
            <p className="mt-2 text-3xl font-bold">124</p>
            <p className="mt-1 text-xs text-green-600">+12% from last month</p>
          </div>

          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-600">Revenue</p>
            <p className="mt-2 text-3xl font-bold">$12,543</p>
            <p className="mt-1 text-xs text-green-600">+8% from last month</p>
          </div>

          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-600">Products</p>
            <p className="mt-2 text-3xl font-bold">48</p>
            <p className="mt-1 text-xs text-gray-600">5 out of stock</p>
          </div>

          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-600">Pending Orders</p>
            <p className="mt-2 text-3xl font-bold">8</p>
            <p className="mt-1 text-xs text-orange-600">Requires attention</p>
          </div>
        </div>

        {/* Recent Orders Table */}
        <div className="rounded-lg border bg-white shadow-sm">
          <div className="border-b p-6">
            <h2 className="text-lg font-semibold">Recent Orders</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Order ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">#1024</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">John Doe</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">$150.00</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">
                    <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800">
                      Completed
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">#1023</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">Jane Smith</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">$89.99</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">
                    <span className="rounded-full bg-yellow-100 px-2 py-1 text-xs font-medium text-yellow-800">
                      Pending
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
