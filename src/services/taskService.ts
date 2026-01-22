import { Task, TaskStatus } from '@prisma/client'
import { TaskRepository } from '../repositories/taskRepository'

export interface TaskService {
  createTask: (
    userId: number,
    title: string,
    description?: string
  ) => Promise<Task>
  getMyTasks: (userId: number) => Promise<Task[]>
  updateStatus: (taskId: number, status: TaskStatus) => Promise<Task>
}

export const createTaskService = (taskRepo: TaskRepository): TaskService => ({
  createTask: (userId: number, title: string, description?: string) =>
    taskRepo.createTask({ userId, title, description }),

  getMyTasks: (userId: number) => taskRepo.getTasksByUser(userId),

  updateStatus: (taskId: number, status: TaskStatus) =>
    taskRepo.updateStatus(taskId, status),
})
