import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { Employee } from './employee.entity';
import { BadRequestException } from '@nestjs/common';


@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Employee)
    private repo: MongoRepository<Employee>,
  ) {}

  create(employee: Employee) {
  if (employee.startTime >= employee.endTime) {
    throw new BadRequestException('startTime must be before endTime');
  }
  return this.repo.save(employee);
}

  findAll() {
    return this.repo.find();
  }

  findOne(id: string) {
    return this.repo.findOneBy({ id: new ObjectId(id) });
  }

  update(id: string, employee: Employee) {
  if (employee.startTime >= employee.endTime) {
    throw new BadRequestException('startTime must be before endTime');
  }
  return this.repo.update(new ObjectId(id), employee);
}

  remove(id: string) {
    return this.repo.delete(id);
  }

  calculateWorkedHours(employee: Employee): number {
  const start = new Date(employee.startTime).getTime();
  const end = new Date(employee.endTime).getTime();
  const hours = (end - start) / (1000 * 60 * 60); 
  return hours;
}

calculateSalary(employee: Employee): number {
  return this.calculateWorkedHours(employee) * employee.hourlyRate;
}

calculateTax(employee: Employee): number {
  return this.calculateSalary(employee) * 0.09;
}



}