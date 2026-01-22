import express from 'express'

// import { prisma } from './lib/prisma';

// import { createAuthRepository } from './repositories/authRepository';
// import { createTaskRepository } from './repositories/taskRepository';

// import { createAuthService } from './services/authService';
// import { createTaskService } from './services/taskService';

// import { createAuthController } from './controllers/authController';
// import { createTaskController } from './controllers/taskController';

// import { authRoutes } from './routes/authRoutes';
// import { taskRoutes } from './routes/taskRoutes';

// import { errorMiddleware } from './middlewares/errorMiddleware';

export const createApp = () => {
  const app = express()

  // core middleware
  app.use(express.json())

  //   // ===== Dependency Injection =====
  //   const authRepo = createAuthRepository(prisma);
  //   const taskRepo = createTaskRepository(prisma);

  //   const authService = createAuthService(authRepo);
  //   const taskService = createTaskService(taskRepo);

  //   const authController = createAuthController(authService);
  //   const taskController = createTaskController(taskService);

  //   // routes
  //   app.use('/auth', authRoutes(authController));
  //   app.use('/tasks', taskRoutes(taskController));

  //   // error middleware (ALWAYS last)
  //   app.use(errorMiddleware);

  return app
}
