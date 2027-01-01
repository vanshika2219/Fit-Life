import { verifyToken } from '../utils/token.js';
import { ApiError } from '../utils/ApiError.js';

export function auth(req, res, next) {
  try {
    req.userId = verifyToken(req.cookies.token).id;
  } catch {
    throw new ApiError(401, 'Please log in');
  }
  next();
}