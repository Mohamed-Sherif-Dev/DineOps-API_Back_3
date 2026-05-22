import { z } from 'zod';

export const createMenuItemSchema = z.object({
    name: z.string().min(2),
    description: z.string().optional(),
    price: z.number().positive(),
    category: z.string().min(2),
    isAvailble: z.boolean().optional()

});


export const updateMenuItemSchema =
    createMenuItemSchema.partial();