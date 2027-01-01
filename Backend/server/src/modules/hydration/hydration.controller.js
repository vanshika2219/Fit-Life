import * as service from './hydration.service.js';

export const add = async (req, res) =>
  res.status(201).json(await service.addEntry(req.userId, req.body));

export const getDay = async (req, res) =>
  res.json(await service.getDay(req.userId, String(req.query.date)));