import { z } from 'zod';

export const createTableSchema = z.object({
  tableNumber: z.number().int().positive(),

  seats: z.number().int().positive(),

  isAvailable: z.boolean().optional(),
});

export const updateTableSchema =
  createTableSchema.partial();