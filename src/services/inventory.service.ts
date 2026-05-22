import prisma from '../config/prisma';

import AppError from '../utils/appError';

interface InventoryData {
  itemName: string;
  quantity: number;
  lowStockThreshold: number;
  unit: string;
}

export const createInventoryItem = async (
  data: InventoryData
) => {
  return prisma.inventory.create({
    data,
  });
};

export const getInventory = async () => {
  return prisma.inventory.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });
};

export const updateInventoryItem = async (
  id: string,
  data: Partial<InventoryData>
) => {
  return prisma.inventory.update({
    where: {
      id,
    },
    data,
  });
};

export const deleteInventoryItem = async (
  id: string
) => {
  return prisma.inventory.delete({
    where: {
      id,
    },
  });
};

export const getLowStockItems = async () => {
  const inventoryItems =
    await prisma.inventory.findMany();

  return inventoryItems.filter(
    (item) =>
      item.quantity <= item.lowStockThreshold
  );
};