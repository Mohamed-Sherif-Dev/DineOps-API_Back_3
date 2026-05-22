import prisma from '../config/prisma';
import AppError from '../utils/appError';

interface CreateTableData {
  tableNumber: number;
  seats: number;
  isAvailable?: boolean;
}

export const createTable = async (
  data: CreateTableData
) => {
  const existingTable = await prisma.table.findUnique({
    where: {
      tableNumber: data.tableNumber,
    },
  });

  if (existingTable) {
    throw new AppError(
      'Table number already exists',
      400
    );
  }

  return prisma.table.create({
    data: {
      ...data,
      isAvailable: data.isAvailable ?? true,
    },
  });
};

export const getAllTables = async () => {
  return prisma.table.findMany({
    orderBy: {
      tableNumber: 'asc',
    },
  });
};

export const updateTable = async (
  id: string,
  data: Partial<CreateTableData>
) => {
  return prisma.table.update({
    where: {
      id,
    },
    data,
  });
};

export const deleteTable = async (id: string) => {
  return prisma.table.delete({
    where: {
      id,
    },
  });
};