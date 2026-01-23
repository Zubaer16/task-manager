import { createAuthService } from '../../src/services/authService'
import * as hashUtil from '../../src/utils/hash'
import * as jwtUtil from '../../src/utils/jwt'

describe('AuthService Unit Test', () => {
  const mockAuthRepo = {
    findByEmail: jest.fn(),
    createUser: jest.fn(),
  }

  const authService = createAuthService(mockAuthRepo as any)

  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('register', () => {
    it('should register user and return token', async () => {
      mockAuthRepo.findByEmail.mockResolvedValue(null)
      mockAuthRepo.createUser.mockResolvedValue({
        id: 1,
        email: 'test@mail.com',
      })

      jest.spyOn(hashUtil, 'hashPassword').mockResolvedValue('hashed_pw')
      jest.spyOn(jwtUtil, 'signToken').mockReturnValue('fake_jwt')

      const token = await authService.register('test@mail.com', '123456')

      expect(mockAuthRepo.findByEmail).toHaveBeenCalledWith('test@mail.com')
      expect(hashUtil.hashPassword).toHaveBeenCalledWith('123456')
      expect(mockAuthRepo.createUser).toHaveBeenCalledWith(
        'test@mail.com',
        'hashed_pw'
      )
      expect(token).toBe('fake_jwt')
    })

    it('should throw error if user already exists', async () => {
      mockAuthRepo.findByEmail.mockResolvedValue({ id: 1 })

      await expect(
        authService.register('test@mail.com', '123456')
      ).rejects.toThrow('User already exists')
    })
  })

  describe('login', () => {
    it('should login and return token', async () => {
      mockAuthRepo.findByEmail.mockResolvedValue({
        id: 1,
        email: 'test@mail.com',
        password: 'hashed_pw',
      })

      jest.spyOn(hashUtil, 'comparePassword').mockResolvedValue(true)

      jest.spyOn(jwtUtil, 'signToken').mockReturnValue('fake_jwt')

      const token = await authService.login('test@mail.com', '123456')

      expect(hashUtil.comparePassword).toHaveBeenCalled()
      expect(token).toBe('fake_jwt')
    })

    it('should throw error if user not found', async () => {
      mockAuthRepo.findByEmail.mockResolvedValue(null)

      await expect(authService.login('x@mail.com', '123')).rejects.toThrow(
        'Invalid credentials'
      )
    })

    it('should throw error if password invalid', async () => {
      mockAuthRepo.findByEmail.mockResolvedValue({
        id: 1,
        email: 'test@mail.com',
        password: 'hashed_pw',
      })

      jest.spyOn(hashUtil, 'comparePassword').mockResolvedValue(false)

      await expect(authService.login('test@mail.com', 'wrong')).rejects.toThrow(
        'Invalid credentials'
      )
    })
  })
})
