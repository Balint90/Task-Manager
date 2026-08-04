import { prisma } from '../../db/prisma';
import { TaskStatus } from '../../generated/prisma';

type CreateTaskData = {
  title: string;
  projectId: string;
  userId: string;
  status: TaskStatus;
};

export const tasksRepository = {
  create(data: CreateTaskData) {
    return prisma.task.create({ data });
  },

  findByIdAndUserId(taskId: string, userId: string) {
    return prisma.task.findFirst({
      where: {
        id: taskId,
        userId,
      },
    });
  },

  updateStatus(taskId: string, status: TaskStatus) {
    return prisma.task.update({
      where: {
        id: taskId,
      },
      data: {
        status,
      },
    });
  },

  findAssignedToUser(userId: string) {
    return prisma.task.findMany({
      where: {
        userId,
      },
      include: {
        project: true,
      },
    });
  },
};
