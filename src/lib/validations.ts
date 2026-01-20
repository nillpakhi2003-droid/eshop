import { z } from "zod"

export const productSchema = z.object({
  title: z.string()
    .min(3, "Product title must be at least 3 characters")
    .max(100, "Product title must be less than 100 characters"),
  
  handle: z.string()
    .optional()
    .refine((val) => !val || /^[a-z0-9-]+$/.test(val), {
      message: "Handle can only contain lowercase letters, numbers, and hyphens",
    }),
  
  description: z.string()
    .min(10, "Description must be at least 10 characters")
    .max(5000, "Description must be less than 5000 characters")
    .optional(),
  
  status: z.enum(["draft", "active", "archived"]),
  
  thumbnail: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  
  variants: z.array(z.object({
    title: z.string(),
    prices: z.array(z.object({
      amount: z.number().min(0, "Price must be positive"),
      currency_code: z.string(),
    })),
    inventory_quantity: z.number().min(0, "Inventory must be positive"),
  })),
})

export const vendorLoginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
})

export const vendorRegisterSchema = z.object({
  handle: z.string()
    .min(3, "Handle must be at least 3 characters")
    .max(50, "Handle must be less than 50 characters")
    .regex(/^[a-z0-9-]+$/, "Handle can only contain lowercase letters, numbers, and hyphens"),
  
  name: z.string()
    .min(3, "Store name must be at least 3 characters")
    .max(100, "Store name must be less than 100 characters"),
  
  email: z.string().email("Invalid email address"),
  
  password: z.string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
  
  first_name: z.string()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must be less than 50 characters"),
  
  last_name: z.string()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must be less than 50 characters"),
  
  logo: z.string().url("Must be a valid URL").optional().or(z.literal("")),
})

export type ProductFormData = z.infer<typeof productSchema>
export type VendorLoginFormData = z.infer<typeof vendorLoginSchema>
export type VendorRegisterFormData = z.infer<typeof vendorRegisterSchema>
