
import jwt from 'jsonwebtoken';
import { InvalidCredentialsError } from '../errors/InvalidCredentialsError';

export class AuthService {
  async login(email: string, password: string): Promise<string> {
    if (email !== 'admin@test.com' || password !== '1234') {
      throw new InvalidCredentialsError();
    }
    return jwt.sign({ email }, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
  }
}
