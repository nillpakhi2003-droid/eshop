"use client"

import Link from "next/link"
import Image from "next/image"
import { Plus, MoreHorizontal, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface Product {
  id: string
  name: string
  image: string
  price: number
  inventory: number
  status: "active" | "draft" | "out_of_stock"
}

interface VendorProductsTableProps {
  products?: Product[]
}

// Mock data for demonstration
const mockProducts: Product[] = [
  {
    id: "1",
    name: "Wireless Headphones",
    image: "https://via.placeholder.com/80",
    price: 99.99,
    inventory: 45,
    status: "active",
  },
  {
    id: "2",
    name: "Smart Watch",
    image: "https://via.placeholder.com/80",
    price: 249.99,
    inventory: 12,
    status: "active",
  },
  {
    id: "3",
    name: "Phone Case",
    image: "https://via.placeholder.com/80",
    price: 19.99,
    inventory: 0,
    status: "out_of_stock",
  },
  {
    id: "4",
    name: "USB Cable",
    image: "https://via.placeholder.com/80",
    price: 12.99,
    inventory: 150,
    status: "active",
  },
  {
    id: "5",
    name: "Laptop Stand - New Product",
    image: "https://via.placeholder.com/80",
    price: 45.00,
    inventory: 8,
    status: "draft",
  },
]

const statusConfig = {
  active: { label: "Active", variant: "success" as const },
  draft: { label: "Draft", variant: "secondary" as const },
  out_of_stock: { label: "Out of Stock", variant: "destructive" as const },
}

export default function VendorProductsTable({
  products = mockProducts,
}: VendorProductsTableProps) {
  return (
    <div className="space-y-4">
      {/* Header with Add Product button */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Products</h2>
          <p className="mt-1 text-sm text-gray-600">
            Manage your product inventory
          </p>
        </div>
        <Link href="/vendor/products/create">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Product
          </Button>
        </Link>
      </div>

      {/* Table container with mobile scroll */}
      <div className="overflow-x-auto rounded-lg border bg-white shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-20">Image</TableHead>
              <TableHead className="min-w-[200px]">Name</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Inventory</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-20">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <p className="text-sm text-gray-500">No products found</p>
                    <Link href="/vendor/products/create">
                      <Button variant="outline" size="sm" className="gap-2">
                        <Plus className="h-4 w-4" />
                        Add your first product
                      </Button>
                    </Link>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className="relative h-12 w-12 overflow-hidden rounded-md border">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>${product.price.toFixed(2)}</TableCell>
                  <TableCell>
                    <span
                      className={
                        product.inventory < 10
                          ? "text-orange-600 font-medium"
                          : ""
                      }
                    >
                      {product.inventory} units
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusConfig[product.status].variant}>
                      {statusConfig[product.status].label}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Table footer with count */}
      <div className="text-sm text-gray-600">
        Showing {products.length} product{products.length !== 1 ? "s" : ""}
      </div>
    </div>
  )
}
