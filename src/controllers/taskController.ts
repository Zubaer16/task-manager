import { Request, Response } from 'express'
import { TaskService } from '../services/taskService'

export const createTaskController = (taskService: TaskService) => ({
  create: async (req: Request, res: Response) => {
    if (!req.user) return res.status(401).json({ message: 'Unauthorized' })

    const task = await taskService.createTask(
      req.user.id,
      req.body.title,
      req.body.description
    )

    res.json(task)
  },

  myTasks: async (req: Request, res: Response) => {
    if (!req.user) return res.status(401).json({ message: 'Unauthorized' })

    const tasks = await taskService.getMyTasks(req.user.id)
    res.json(tasks)
  },
})
