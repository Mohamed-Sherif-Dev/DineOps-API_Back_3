import prisma from '../config/prisma';
import AppError from '../utils/appError';

interface OrderItemInput {
  menuItemId: string;
  quantity: number;
}

interface CreateOrderData {
  tableId: string;
  items: OrderItemInput[];
}

export const createOrder = async (
  data: CreateOrderData
) => {
  const table = await prisma.table.findUnique({
    where: {
      id: data.tableId,
    },
  });

  if (!table) {
    throw new AppError('Table not found', 404);
  }

  return prisma.$transaction(async (tx) => {
    let totalAmount = 0;

    const processedItems = [];

    for (const item of data.items) {
      const menuItem = await tx.menuItem.findUnique({
        where: {
          id: item.menuItemId,
        },
        include: {
          inventoryItem: true,
        },
      });

      if (!menuItem) {
        throw new AppError(
          'Menu item not found',
          404
        );
      }

      if (!menuItem.isAvailable) {
        throw new AppError(
          `${menuItem.name} is unavailable`,
          400
        );
      }

      if (!menuItem.inventoryItem) {
        throw new AppError(
          `Inventory not linked for ${menuItem.name}`,
          400
        );
      }

      if (
        menuItem.inventoryItem.quantity <
        item.quantity
      ) {
        throw new AppError(
          `Insufficient stock for ${menuItem.name}`,
          400
        );
      }

      const subtotal =
        menuItem.price * item.quantity;

      totalAmount += subtotal;

      processedItems.push({
        menuItemId: menuItem.id,
        quantity: item.quantity,
        unitPrice: menuItem.price,
        subtotal,
        inventoryId: menuItem.inventoryItem.id,
      });
    }

    const order = await tx.order.create({
      data: {
        tableId: data.tableId,
        totalAmount,
      },
    });

    for (const item of processedItems) {
      await tx.orderItem.create({
        data: {
          orderId: order.id,
          menuItemId: item.menuItemId,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          subtotal: item.subtotal,
        },
      });

      await tx.inventory.update({
        where: {
          id: item.inventoryId,
        },
        data: {
          quantity: {
            decrement: item.quantity,
          },
        },
      });
    }

    return tx.order.findUnique({
      where: {
        id: order.id,
      },
      include: {
        orderItems: true,
      },
    });
  });
};

export const getOrders = async () => {
  return prisma.order.findMany({
    include: {
      table: true,
      orderItems: {
        include: {
          menuItem: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
};

export const updateOrderStatus = async (
  id: string,
  status:
    | 'PENDING'
    | 'PREPARING'
    | 'SERVED'
    | 'PAID'
    | 'CANCELLED'
) => {
  return prisma.order.update({
    where: {
      id,
    },
    data: {
      status,
    },
  });
};