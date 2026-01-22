import { Request, Response } from 'express'
import { AuthService } from '../services/authService'

export interface AuthController {
  register: (req: Request, res: Response) => Promise<Response>
  login: (req: Request, res: Response) => Promise<Response>
}

export const createAuthController = (
  authService: AuthService
): AuthController => ({
  register: async (req: Request, res: Response) => {
    const { email, password } = req.body
    const token = await authService.register(email, password)
    return res.json({ token })
  },

  login: async (req: Request, res: Response) => {
    const { email, password } = req.body
    const token = await authService.login(email, password)
    return res.json({ token })
  },
})
