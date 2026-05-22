import { z } from 'zod';

export const createOrderSchema = z.object({
  tableId: z.string(),

  items: z.array(
    z.object({
      menuItemId: z.string(),

      quantity: z.number().int().positive(),
    })
  ),
});