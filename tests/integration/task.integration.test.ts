import request from 'supertest'
import { createApp } from '../../src/app'
import { prisma } from '../../src/lib/prisma'

const app = createApp()

describe('Task Integration Test', () => {
  let token: string

  beforeAll(async () => {
    // clean database
    await prisma.task.deleteMany()
    await prisma.user.deleteMany()

    // register user
    const res = await request(app).post('/auth/register').send({
      email: 'test@test.com',
      password: '123456',
    })

    token = res.body.token
  })

  afterAll(async () => {
    await prisma.$disconnect()
  })

  it('should create a task for authenticated user', async () => {
    const res = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'My First Task',
        description: 'integration test',
      })

    expect(res.status).toBe(200)
    expect(res.body.title).toBe('My First Task')
  })

  it('should not allow task creation without token', async () => {
    const res = await request(app)
      .post('/tasks')
      .send({ title: 'No auth task' })

    expect(res.status).toBe(401)
  })
})
