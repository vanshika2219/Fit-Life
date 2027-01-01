import * as service from './progress.service.js';
import { rangeSchema } from './progress.validation.js';
import { ApiError } from '../../utils/ApiError.js';

export const getProgress = async (req, res) => {
  const range = rangeSchema.safeParse(req.query);
  if (!range.success) throw new ApiError(400, range.error.issues[0].message);
  res.json(await service.getProgress(req.userId, range.data));
};