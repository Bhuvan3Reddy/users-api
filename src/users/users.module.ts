import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';
import { User } from './users.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([User])], // gives the service access to the users table
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}