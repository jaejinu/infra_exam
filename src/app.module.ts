import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Visit } from './entities/visit.entity';
import { AppService } from './app.service';
import { AppController } from './app.controller'; // 아래 추가 설명 참고

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      // Docker Compose에서 설정한 환경변수를 읽어옵니다.
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT) || 5432,
      username: process.env.DB_USERNAME || 'user',
      password: process.env.DB_PASSWORD || 'password',
      database: process.env.DB_DATABASE || 'nestjs_db',
      entities: [User, Visit],
      // synchronize: true는 개발 환경에서 엔티티 구조를 DB에 자동으로 반영해줍니다. (실운영 주의)
      synchronize: true, 
    }),
    // 각 엔티티를 Repository로 사용하기 위해 등록합니다.
    TypeOrmModule.forFeature([User, Visit]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}