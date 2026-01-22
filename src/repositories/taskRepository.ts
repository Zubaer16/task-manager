import { PrismaClient, Task, TaskStatus } from '@prisma/client'
export interface TaskRepository {
  createTask: (data: {
    title: string
    description?: string
    userId: number
  }) => Promise<Task>

  getTasksByUser: (userId: number) => Promise<Task[]>

  updateStatus: (id: number, status: TaskStatus) => Promise<Task>
}
export const createTaskRepository = (prisma: PrismaClient) => ({
  createTask: (data: { title: string; description?: string; userId: number }) =>
    prisma.task.create({ data }),

  getTasksByUser: (userId: number) =>
    prisma.task.findMany({ where: { userId } }),

  updateStatus: (id: number, status: TaskStatus) =>
    prisma.task.update({
      where: { id },
      data: { status },
    }),
})
