import * as userService from './user.service.js';

export const getMe = async (req, res) =>
  res.json({ user: await userService.getUser(req.userId) });

export const updateMe = async (req, res) =>
  res.json({ user: await userService.updateUser(req.userId, req.body) });