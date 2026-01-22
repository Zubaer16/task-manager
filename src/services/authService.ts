import { hashPassword, comparePassword } from '../utils/hash'
import { signToken } from '../utils/jwt'
import { AuthRepository } from '../repositories/authRepository'

export interface AuthService {
  register: (email: string, password: string) => Promise<string>
  login: (email: string, password: string) => Promise<string>
}

export const createAuthService = (authRepo: AuthRepository): AuthService => ({
  register: async (email: string, password: string) => {
    const exists = await authRepo.findByEmail(email)
    if (exists) throw new Error('User already exists')

    const hashed = await hashPassword(password)
    const user = await authRepo.createUser(email, hashed)

    return signToken({ userId: user.id, email: user.email })
  },

  login: async (email: string, password: string) => {
    const user = await authRepo.findByEmail(email)
    if (!user) throw new Error('Invalid credentials')

    const valid = await comparePassword(password, user.password)
    if (!valid) throw new Error('Invalid credentials')

    return signToken({ userId: user.id, email: user.email })
  },
})
