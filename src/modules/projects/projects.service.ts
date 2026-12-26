import { CreateProjectInput } from './projects.validation';
import { projectsRepository } from './projects.repository';

export const projectsService = {
  create(input: CreateProjectInput) {
    return projectsRepository.create(input);
  },

  list() {
    return projectsRepository.findAllWithTasks();
  },
};
