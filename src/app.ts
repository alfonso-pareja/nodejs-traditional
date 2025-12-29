import 'dotenv/config';
import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes';
import employeeRoutes from './routes/employee.routes';
import { ErrorHandlerMiddleware } from './middlewares/errorHandler.middleware';

dotenv.config();

export const app = express();

app.use(express.json());

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);

// Error handler (SIEMPRE al final)
app.use(ErrorHandlerMiddleware);
