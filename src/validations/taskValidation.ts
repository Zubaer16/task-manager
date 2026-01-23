import { z } from 'zod'

export const createTaskSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'Title is required'),
    description: z.string().optional(),
  }),
})

export const updateTaskStatusSchema = z.object({
  params: z.object({
    id: z.string().regex(/^\d+$/, 'Task id must be a number'),
  }),
  body: z.object({
    status: z.enum(['pending', 'inProgress', 'done']),
  }),
})
