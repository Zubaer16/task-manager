import { PrismaClient, User } from '@prisma/client'

export interface AuthRepository {
  findByEmail: (email: string) => Promise<User | null>
  createUser: (email: string, password: string) => Promise<User>
}

export const createAuthRepository = (prisma: PrismaClient): AuthRepository => ({
  findByEmail: (email: string) => prisma.user.findUnique({ where: { email } }),

  createUser: (email: string, password: string) =>
    prisma.user.create({
      data: { email, password },
    }),
})
