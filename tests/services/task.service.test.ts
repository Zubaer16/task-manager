import { createTaskService } from '../../src/services/taskService'
import { TaskStatus } from '@prisma/client'

describe('TaskService Unit Test', () => {
  // 🔹 mock repository
  const mockTaskRepo = {
    createTask: jest.fn(),
    getTasksByUser: jest.fn(),
    updateStatus: jest.fn(),
  }

  const taskService = createTaskService(mockTaskRepo)

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should create a task', async () => {
    mockTaskRepo.createTask.mockResolvedValue({
      id: 1,
      title: 'Test Task',
      userId: 10,
    })

    const result = await taskService.createTask(10, 'Test Task', 'desc')

    expect(mockTaskRepo.createTask).toHaveBeenCalledWith({
      userId: 10,
      title: 'Test Task',
      description: 'desc',
    })

    expect(result.title).toBe('Test Task')
  })

  it('should return user tasks', async () => {
    mockTaskRepo.getTasksByUser.mockResolvedValue([
      { id: 1, title: 'Task 1' },
      { id: 2, title: 'Task 2' },
    ])

    const tasks = await taskService.getMyTasks(10)

    expect(mockTaskRepo.getTasksByUser).toHaveBeenCalledWith(10)
    expect(tasks.length).toBe(2)
  })

  it('should update task status', async () => {
    mockTaskRepo.updateStatus.mockResolvedValue({
      id: 1,
      status: TaskStatus.done,
    })

    const task = await taskService.updateStatus(1, TaskStatus.done)

    expect(mockTaskRepo.updateStatus).toHaveBeenCalledWith(1, TaskStatus.done)

    expect(task.status).toBe(TaskStatus.done)
  })
})
