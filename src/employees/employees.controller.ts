import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { Employee } from './employee.entity';

@Controller('employees')
export class EmployeesController {
  constructor(private service: EmployeesService) {}

  @Post()
  create(@Body() employee: Employee) {
    return this.service.create(employee);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() employee: Employee) {
    return this.service.update(id, employee);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }

 @Get(':id/worked-hours')
async getWorkedHours(@Param('id') id: string) {
  const emp = await this.service.findOne(id);
  if (!emp) return { error: 'Employee not found' };
  return { workedHours: this.service.calculateWorkedHours(emp) };
}

@Get(':id/salary')
async getSalary(@Param('id') id: string) {
  const emp = await this.service.findOne(id);
  if (!emp) return { error: 'Employee not found' };
  return { salary: this.service.calculateSalary(emp) };
}

@Get(':id/tax')
async getTax(@Param('id') id: string) {
  const emp = await this.service.findOne(id);
  if (!emp) return { error: 'Employee not found' };
  return { tax: this.service.calculateTax(emp) };
}

  


  
}


