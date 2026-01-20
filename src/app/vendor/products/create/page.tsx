"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import DashboardLayout from "@/components/layouts/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import ImageUpload from "@/components/vendor/image-upload"
import { productSchema } from "@/lib/validations"
import { ArrowLeft, Loader2, Plus, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function CreateProductPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})
  const [formData, setFormData] = useState({
    title: "",
    handle: "",
    description: "",
    status: "draft" as "draft" | "active" | "archived",
    thumbnail: "",
    variants: [
      {
        title: "Default Variant",
        prices: [
          {
            amount: 0,
            currency_code: "usd",
          },
        ],
        inventory_quantity: 0,
      },
    ],
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setValidationErrors({})
    setIsLoading(true)

    try {
      const token = localStorage.getItem("vendor_token")
      
      if (!token) {
        throw new Error("Please login first")
      }

      // Generate handle from title if empty
      const productData = {
        ...formData,
        handle: formData.handle || formData.title.toLowerCase().replace(/\s+/g, "-"),
      }

      // Validate form data
      const validation = productSchema.safeParse(productData)
      
      if (!validation.success) {
        const errors: Record<string, string> = {}
        validation.error.errors.forEach((err) => {
          if (err.path[0]) {
            errors[err.path[0].toString()] = err.message
          }
        })
        setValidationErrors(errors)
        throw new Error("Please fix the validation errors")
      }

      const response = await fetch("http://localhost:9000/store/vendors/me/products/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(validation.data),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to create product")
      }

      // Redirect to products list
      router.push("/vendor/products")
    } catch (err: any) {
      setError(err.message || "Failed to create product")
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVariants = [...formData.variants]
    newVariants[0].prices[0].amount = parseFloat(e.target.value) * 100 // Convert to cents
    setFormData({
      ...formData,
      variants: newVariants,
    })
  }

  const handleInventoryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVariants = [...formData.variants]
    newVariants[0].inventory_quantity = parseInt(e.target.value) || 0
    setFormData({
      ...formData,
      variants: newVariants,
    })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link href="/vendor/products">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Create Product</h1>
            <p className="mt-1 text-sm text-gray-600">
              Add a new product to your store
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Error Message */}
          {error && (
            <div className="flex items-center gap-2 rounded-md bg-red-50 p-4 text-sm text-red-800">
              <AlertCircle className="h-4 w-4" />
              {error}
            </div>
          )}

          {/* Validation Errors */}
          {Object.keys(validationErrors).length > 0 && (
            <div className="rounded-md bg-yellow-50 p-4">
              <p className="mb-2 text-sm font-medium text-yellow-800">
                Please fix the following errors:
              </p>
              <ul className="list-inside list-disc space-y-1 text-sm text-yellow-700">
                {Object.entries(validationErrors).map(([field, message]) => (
                  <li key={field}>{message}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Basic Information */}
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold">Basic Information</h2>
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="title">Product Title *</Label>
                  <Input
                    id="title"
                    name="title"
                    required
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g., Wireless Headphones"
                    disabled={isLoading}
                    className={validationErrors.title ? "border-red-500" : ""}
                  />
                  {validationErrors.title && (
                    <p className="text-xs text-red-600">{validationErrors.title}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="handle">Handle (URL Slug)</Label>
                  <Input
                    id="handle"
                    name="handle"
                    value={formData.handle}
                    onChange={handleChange}
                    placeholder="wireless-headphones"
                    disabled={isLoading}
                  />
                  <p className="text-xs text-gray-500">
                    Auto-generated if left empty
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="draft">Draft</option>
                    <option value="active">Active</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe your product..."
                    rows={4}
                    disabled={isLoading}
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="thumbnail">Product Image</Label>
                  <ImageUpload
                    value={formData.thumbnail}
                    onChange={(url) => setFormData({ ...formData, thumbnail: url })}
                    disabled={isLoading}
                  />
                  {validationErrors.thumbnail && (
                    <p className="text-xs text-red-600">{validationErrors.thumbnail}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Pricing & Inventory */}
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold">Pricing & Inventory</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="price">Price (USD) *</Label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  value={formData.variants[0].prices[0].amount / 100}
                  onChange={handlePriceChange}
                  placeholder="19.99"
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="inventory">Inventory Quantity *</Label>
                <Input
                  id="inventory"
                  name="inventory"
                  type="number"
                  min="0"
                  required
                  value={formData.variants[0].inventory_quantity}
                  onChange={handleInventoryChange}
                  placeholder="100"
                  disabled={isLoading}
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-4">
            <Link href="/vendor/products">
              <Button type="button" variant="outline" disabled={isLoading}>
                Cancel
              </Button>
            </Link>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Product
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
