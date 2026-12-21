import { z } from "zod";

export const ProductSchema = z.object({
  id: z.number(),
  title: z.string(),
  price: z.number(),
  category: z.string(),
  thumbnail: z.url(),
  rating: z.number(),
});

export type Product = z.infer<typeof ProductSchema>;

export const ReviewSchema = z.object({
  rating: z.number(),
  comment: z.string(),
  date: z.string(),
  reviewerName: z.string(),
  // reviewerEmail is not listed on purpose: z.object drops unknown keys,
  // so the email never reaches the app.
});

export type Review = z.infer<typeof ReviewSchema>;

export const ProductDetailSchema = ProductSchema.extend({
  description: z.string(),
  images: z.array(z.url()),
  stock: z.number(),
  brand: z.string().optional(),
  sku: z.string().optional(),
  weight: z.number().optional(),
  dimensions: z
    .object({
      width: z.number(),
      height: z.number(),
      depth: z.number(),
    })
    .optional(),
  warrantyInformation: z.string().optional(),
  shippingInformation: z.string().optional(),
  returnPolicy: z.string().optional(),
  minimumOrderQuantity: z.number().optional(),
  reviews: z.array(ReviewSchema),
});

export type ProductDetail = z.infer<typeof ProductDetailSchema>;
