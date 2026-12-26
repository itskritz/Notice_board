import { z } from 'zod';

// 1. Define rules for Signup
export const signupSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  email: z.string().trim().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['member', 'admin']).optional().default('member')
});

// 2. Define rules for Notices (Create & Edit)
export const noticeSchema = z.object({
  text: z
    .string()
    .trim()
    .min(3, 'Notice must be at least 3 characters')
    .max(300, 'Notice cannot exceed 300 characters')
});

// 3. Reusable middleware wrapper
export const validateBody = (schema, errorRedirectPath) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    // Grab the first friendly error message from Zod
    const firstError = result.error.issues[0].message;
    return res.redirect(`${errorRedirectPath}?error=${encodeURIComponent(firstError)}`);
  }

  req.body = result.data; // Replaces req.body with clean, trimmed data!
  next();
};
export const validateApiBody = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.issues[0].message, status: 400 });
  }
  req.body = result.data;
  next();
};
