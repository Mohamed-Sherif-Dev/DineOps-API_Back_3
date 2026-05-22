import { z } from 'zod';

export const createReservationSchema = z.object({
  customerName: z.string().min(3),

  customerPhone: z.string().min(8),

  reservationTime: z.string(),

  guestsCount: z.number().int().positive(),

  tableId: z.string(),
});