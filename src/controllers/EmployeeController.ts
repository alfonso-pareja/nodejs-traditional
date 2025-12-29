
import { Request, Response } from 'express';
import { EmployeeService } from '../services/EmployeeService';

export class EmployeeController {
  private service = new EmployeeService();

  list = async (_req: Request, res: Response) => {
    res.json(await this.service.list());
  };
}
