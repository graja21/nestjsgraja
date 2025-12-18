import { Entity, Column, ObjectIdColumn } from 'typeorm';
import { ObjectId } from 'mongodb';

@Entity()
export class Employee {
  @ObjectIdColumn()
  id: ObjectId;

  @Column()
  startTime: Date;

  @Column()
  endTime: Date;

  @Column()
  hourlyRate: number;
}
