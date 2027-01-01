import bcrypt from 'bcryptjs';
import { User } from '../users/user.model.js';
import { ApiError } from '../../utils/ApiError.js';

const publicUser = (user) => ({ id: user.id, name: user.name, email: user.email });

export async function register({ name, email, password }) {
  if (await User.exists({ email })) throw new ApiError(409, 'Email already registered');
  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hash });
  return publicUser(user);
}

export async function login({ email, password }) {
  const user = await User.findOne({ email }).select('+password');
  const ok = user && (await bcrypt.compare(password, user.password));
  if (!ok) throw new ApiError(401, 'Wrong email or password');
  return publicUser(user);
}