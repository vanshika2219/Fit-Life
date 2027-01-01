import * as service from './step.service.js';

export const save = async (req, res) =>
  res.json(await service.saveDay(req.userId, req.body));

export const getDay = async (req, res) =>
  res.json(await service.getDay(req.userId, String(req.query.date)));