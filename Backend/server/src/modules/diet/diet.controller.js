import * as service from './diet.service.js';

export const createPlan = async (req, res) =>
  res.json(await service.createPlan(req.userId, req.body));