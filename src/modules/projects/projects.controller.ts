import { Request, Response } from 'express';

import { projectsService } from './projects.service';
import { validateCreateProjectInput } from './projects.validation';

export const projectsController = {
  async create(req: Request, res: Response) {
    const input = validateCreateProjectInput(req.body);
    const project = await projectsService.create(input);

    return res.status(201).json(project);
  },

  async list(req: Request, res: Response) {
    const projects = await projectsService.list();

    return res.status(200).json(projects);
  },
};
