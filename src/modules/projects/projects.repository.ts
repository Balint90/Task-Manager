import { prisma } from '../../db/prisma';

type CreateProjectData = {
  name: string;
  description?: string;
};

export const projectsRepository = {
  create(data: CreateProjectData) {
    return prisma.project.create({ data });
  },

  findById(id: string) {
    return prisma.project.findUnique({ where: { id } });
  },

  findAllWithTasks() {
    return prisma.project.findMany({
      include: {
        tasks: true,
      },
    });
  },
};
