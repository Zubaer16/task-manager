import { Router } from 'express'
import { AuthController } from '../controllers/authController'
import { validate } from '../middlewares/validate'
import { registerSchema, loginSchema } from '../validations/authValidation'

export const authRoutes = (controller: AuthController) => {
  const router = Router()
  router.post('/register', validate(registerSchema), controller.register)
  router.post('/login', validate(loginSchema), controller.login)

  return router
}
