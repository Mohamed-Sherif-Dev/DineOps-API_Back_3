import prisma from '../config/prisma';
import AppError from '../utils/appError';
import { comparePassword, hashPassword } from '../utils/hash';
import { generateToken } from '../utils/jwt';

interface RegisterData {
  name: string;
  email: string;
  password: string;
  role?: 'ADMIN' | 'STAFF';
}

export const registerUser = async (data: RegisterData) => {
  const existingUser = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if (existingUser) {
    throw new AppError('Email already exists', 400);
  }

  const hashedPassword = await hashPassword(data.password);

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashedPassword,
      role: data.role || 'STAFF',
    },
  });

  return {
    id: user.id,
    email: user.email,
    role: user.role,
  };
};

export const loginUser = async (
  email: string,
  password: string
) => {
  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (!user) {
    throw new AppError('Invalid credentials', 401);
  }

  const isPasswordValid = await comparePassword(
    password,
    user.password
  );

  if (!isPasswordValid) {
    throw new AppError('Invalid credentials', 401);
  }

  const token = generateToken({
    id: user.id,
    role: user.role,
  });

  return {
    token,
  };
};