const { z } = require('zod');

// Register validation schema
const registerSchema = z.object({
  email: z
    .string()
    .email('Invalid email format')
    .min(1, 'Email is required'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters long')
    .max(100, 'Password is too long'),
  role: z
    .enum(['user', 'admin'])
    .default('user')
    .optional()
});

// Login validation schema
const loginSchema = z.object({
  email: z
    .string()
    .email('Invalid email format')
    .min(1, 'Email is required'),
  password: z
    .string()
    .min(1, 'Password is required')
});

module.exports = {
  registerSchema,
  loginSchema
};
