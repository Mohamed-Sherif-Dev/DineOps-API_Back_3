import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import prisma from './config/prisma';
import authRoutes from './routes/auth.routes';
import errorMiddleware from './middlewares/error.middleware';
import userRoutes from './routes/user.routes';
import menuRoutes from './routes/menu.routes';
import tableRoutes from './routes/table.routes';
import reservationRoutes from './routes/reservation.routes';
import orderRoutes from './routes/order.routes';
import inventoryRoutes from './routes/inventory.routes';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger';
import loggerMiddleware from './middlewares/logger.middleware';


const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use(loggerMiddleware);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/tables', tableRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/inventory', inventoryRoutes);













app.get('/api/health', async (_req, res) => {
  const tablesCount = await prisma.table.count();

  res.status(200).json({
    success: true,
    message: 'DineOps API is running',
    tablesCount,
  });
});
app.use(errorMiddleware);
export default app;