import prisma from '../config/prisma';
import AppError from '../utils/appError';

interface CreateReservationData {
  customerName: string;
  customerPhone: string;
  reservationTime: string;
  guestsCount: number;
  tableId: string;
}

export const createReservation = async (
  data: CreateReservationData
) => {
  const table = await prisma.table.findUnique({
    where: {
      id: data.tableId,
    },
  });

  if (!table) {
    throw new AppError('Table not found', 404);
  }

  if (!table.isAvailable) {
    throw new AppError(
      'Table is not available',
      400
    );
  }

  if (data.guestsCount > table.seats) {
    throw new AppError(
      'Guests exceed table capacity',
      400
    );
  }

  const reservationDate = new Date(
    data.reservationTime
  );

  const existingReservation =
    await prisma.reservation.findFirst({
      where: {
        tableId: data.tableId,
        reservationTime: reservationDate,
        status: 'RESERVED',
      },
    });

  if (existingReservation) {
    throw new AppError(
      'Table already reserved at this time',
      400
    );
  }

  return prisma.reservation.create({
    data: {
      customerName: data.customerName,
      customerPhone: data.customerPhone,
      reservationTime: reservationDate,
      guestsCount: data.guestsCount,
      tableId: data.tableId,
    },
  });
};

export const cancelReservation = async (
  id: string
) => {
  return prisma.reservation.update({
    where: {
      id,
    },
    data: {
      status: 'CANCELLED',
    },
  });
};

export const getReservations = async () => {
  return prisma.reservation.findMany({
    include: {
      table: true,
    },
    orderBy: {
      reservationTime: 'asc',
    },
  });
};