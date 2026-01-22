import { Request, Response } from 'express'
import { AuthService } from '../services/authService'

export const createAuthController = (authService: AuthService) => ({
  register: async (req: Request, res: Response) => {
    const { email, password } = req.body
    const token = await authService.register(email, password)
    res.json({ token })
  },

  login: async (req: Request, res: Response) => {
    const { email, password } = req.body
    const token = await authService.login(email, password)
    res.json({ token })
  },
})
