
import { EmployeeRepository } from '../repositories/EmployeeRepository';

export class EmployeeService {
  private repo = new EmployeeRepository();

  async list() {
    return this.repo.findAll();
  }
}
