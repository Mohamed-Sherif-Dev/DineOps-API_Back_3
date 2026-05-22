import { z } from 'zod';

export const createInventorySchema = z.object({
  itemName: z.string().min(2),

  quantity: z.number().int().nonnegative(),

  lowStockThreshold: z.number().int().positive(),

  unit: z.string().min(1),
});

export const updateInventorySchema =
  createInventorySchema.partial();