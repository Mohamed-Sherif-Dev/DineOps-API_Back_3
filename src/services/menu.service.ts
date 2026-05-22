import prisma from '../config/prisma';
import AppError from '../utils/appError';

interface CreateMenuItemData {
  name: string;
  description?: string;
  price: number;
  category: string;
  isAvailable?: boolean;
}

export const createMenuItem = async (
  data: CreateMenuItemData
) => {
  return prisma.menuItem.create({
    data: {
      ...data,
      isAvailable: data.isAvailable ?? true,
    },
  });
};

export const getAllMenuItems = async () => {
  return prisma.menuItem.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });
};

export const getMenuItemById = async (id: string) => {
  const menuItem = await prisma.menuItem.findUnique({
    where: {
      id,
    },
  });

  if (!menuItem) {
    throw new AppError('Menu item not found', 404);
  }

  return menuItem;
};

export const updateMenuItem = async (
  id: string,
  data: Partial<CreateMenuItemData>
) => {
  await getMenuItemById(id);

  return prisma.menuItem.update({
    where: {
      id,
    },
    data,
  });
};

export const deleteMenuItem = async (id: string) => {
  await getMenuItemById(id);

  await prisma.menuItem.delete({
    where: {
      id,
    },
  });

  return {
    message: 'Menu item deleted successfully',
  };
};