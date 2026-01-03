
// src/entities/visit.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from './user.entity';

@Entity()
export class Visit {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  visitedAt: Date;

  @ManyToOne(() => User, (user) => user.visits)
  user: User;
}