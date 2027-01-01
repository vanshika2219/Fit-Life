import * as authService from './auth.service.js';
import { createToken } from '../../utils/token.js';

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
};

function sendUser(res, status, user) {
  res.cookie('token', createToken(user.id), { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 });
  res.status(status).json({ user });
}

export const register = async (req, res) =>
  sendUser(res, 201, await authService.register(req.body));

export const login = async (req, res) =>
  sendUser(res, 200, await authService.login(req.body));

export const logout = (req, res) => {
  res.clearCookie('token', cookieOptions);
  res.json({ message: 'Logged out' });
};