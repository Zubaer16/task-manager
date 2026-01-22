import { z } from 'zod'
import { TaskStatus } from '@prisma/client'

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
    // z.nativeEnum(TaskStatus) is deprecated → use z.enum()
    status: z.enum(Object.values(TaskStatus) as [string, ...string[]]),
  }),
})
