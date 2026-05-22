import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';

import {
  cancelReservation,
  createReservation,
  getReservations,
} from '../services/reservation.service';

import {
  createReservationSchema,
} from '../validations/reservation.validation';

export const create = asyncHandler(
  async (req: Request, res: Response) => {
    const validatedData =
      createReservationSchema.parse(req.body);

    const reservation =
      await createReservation(validatedData);

    res.status(201).json({
      success: true,
      data: reservation,
    });
  }
);

export const getAll = asyncHandler(
  async (_req: Request, res: Response) => {
    const reservations =
      await getReservations();

    res.status(200).json({
      success: true,
      data: reservations,
    });
  }
);

export const cancel = asyncHandler(
  async (req: Request, res: Response) => {
    const reservation =
      await cancelReservation(req.params.id as string);

    res.status(200).json({
      success: true,
      data: reservation,
    });
  }
);