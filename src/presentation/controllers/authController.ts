import { Request, Response } from 'express';
import { LoginUser } from '../../application/use-cases/auth/LoginUser';
import { UserRepository } from '../../infrastructure/repositories/UserRepository';

const userRepository = new UserRepository();

export class AuthController {
  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      const loginUseCase = new LoginUser(userRepository);
      const result = await loginUseCase.execute(email, password);
      
      res.status(200).json(result);
    } catch (error: any) {
      res.status(401).json({ error: error.message });
    }
  }
}