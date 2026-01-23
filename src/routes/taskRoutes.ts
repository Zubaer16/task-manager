import { Router } from 'express'
import { authMiddleware } from '../middlewares/authMiddleware'
import { TaskController } from '../controllers/taskController'
import { validate } from '../middlewares/validate'
import {
  createTaskSchema,
  updateTaskStatusSchema,
} from '../validations/taskValidation'

export const taskRoutes = (controller: TaskController) => {
  const router = Router()
  router.use(authMiddleware)
  router.post('/', validate(createTaskSchema), controller.create)
  router.get('/', controller.myTasks)
  router.patch('/:id', validate(updateTaskStatusSchema), controller.update)
  return router
}
