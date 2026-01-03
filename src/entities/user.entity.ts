// src/entities/user.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Visit } from './visit.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  @ApiProperty({ example: 1 })
  id: number;

  @Column()
  @ApiProperty({ example: '홍길동' })
  name: string;

  @Column({ unique: true })
  @ApiProperty({ example: 'test@example.com' })
  email: string;

  @OneToMany(() => Visit, (visit) => visit.user)
  visits: Visit[];
}
