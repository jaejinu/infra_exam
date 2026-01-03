import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { Visit } from './entities/visit.entity';

@Injectable()
export class AppService implements OnModuleInit {
  constructor(
    @InjectRepository(User) private userRepo: Repository<User>,
    @InjectRepository(Visit) private visitRepo: Repository<Visit>,
  ) {}

  async onModuleInit() {
    const userCount = await this.userRepo.count();
    if (userCount === 0) {
      // 1. 샘플 회원 생성
      const user = await this.userRepo.save({ name: '홍길동', email: 'hong@test.com' });
      const user2 = await this.userRepo.save({ name: '김철수', email: 'kim@test.com' });

      // 2. 샘플 방문 기록 생성
      await this.visitRepo.save({ user });
      await this.visitRepo.save({ user: user2 });
      console.log('✅ 초기 데이터 시딩 완료!');
    }
  }

  async getUsers() {
    return this.userRepo.find({ relations: ['visits'] });
  }
}