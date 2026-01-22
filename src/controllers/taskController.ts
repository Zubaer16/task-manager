import { Request, Response } from 'express'
import { TaskService } from '../services/taskService'

interface AuthRequest extends Request {
  user?: {
    id: number
    email: string
  }
}
export interface TaskController {
  create: (req: AuthRequest, res: Response) => Promise<Response>
  myTasks: (req: AuthRequest, res: Response) => Promise<Response>
  update: (req: AuthRequest, res: Response) => Promise<Response>
}

export const createTaskController = (
  taskService: TaskService
): TaskController => ({
  create: async (req: AuthRequest, res: Response): Promise<Response> => {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' })
    }

    const task = await taskService.createTask(
      req.user.id,
      req.body.title,
      req.body.description
    )

    return res.json(task)
  },

  myTasks: async (req: AuthRequest, res: Response): Promise<Response> => {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' })
    }

    const tasks = await taskService.getMyTasks(req.user.id)
    return res.json(tasks)
  },
  update: async (req: AuthRequest, res: Response): Promise<Response> => {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' })
    }
    try {
      let taskIdParam = req.params.id

      // Type narrowing
      if (Array.isArray(taskIdParam)) {
        taskIdParam = taskIdParam[0] // যদি multiple params এ আসে
      }
      const taskId = parseInt(taskIdParam, 10)
      const { status } = req.body

      // Call service
      const updatedTask = await taskService.updateStatus(taskId, status)

      return res.json(updatedTask)
    } catch (err: any) {
      return res.status(400).json({ message: err.message })
    }
  },
})
