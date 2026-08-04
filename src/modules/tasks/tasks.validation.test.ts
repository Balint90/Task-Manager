import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { TaskStatus } from '../../generated/prisma';
import { ApiError } from '../../shared/errors/ApiError';
import { validateCreateTaskInput, validateUpdateTaskStatusInput } from './tasks.validation';

describe('tasks validation', () => {
  it('normalizes valid task creation input', () => {
    const input = validateCreateTaskInput({
      title: '  Create API docs  ',
      projectId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
    });

    assert.deepEqual(input, {
      title: 'Create API docs',
      projectId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
    });
  });

  it('rejects invalid project ids', () => {
    assert.throws(
      () => validateCreateTaskInput({ title: 'Create API docs', projectId: 'not-a-uuid' }),
      (error) => error instanceof ApiError && error.translationKey === 'errors.invalidId',
    );
  });

  it('accepts known task statuses', () => {
    const input = validateUpdateTaskStatusInput({ status: TaskStatus.IN_PROGRESS });

    assert.deepEqual(input, { status: TaskStatus.IN_PROGRESS });
  });

  it('rejects unknown task statuses', () => {
    assert.throws(
      () => validateUpdateTaskStatusInput({ status: 'BLOCKED' as TaskStatus }),
      (error) => error instanceof ApiError && error.translationKey === 'errors.invalidTaskStatus',
    );
  });
});
