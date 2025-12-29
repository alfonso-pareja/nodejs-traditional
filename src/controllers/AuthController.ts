
import { Request, Response } from 'express';
import { AuthService } from '../services/AuthService';

export class AuthController {
  private service = new AuthService();

  login = async (req: Request, res: Response) => {
    const token = await this.service.login(req.body.email, req.body.password);
    res.json({ token });
  };
}
