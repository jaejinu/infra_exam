import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { User } from './entities/user.entity';

@ApiTags('Users')
@Controller('users')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: '전체 유저 및 방문 기록 조회' })
  @ApiResponse({ status: 200, type: [User] })
  async getUsers() {
    return await this.appService.getUsers();
  }
}