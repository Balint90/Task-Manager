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
