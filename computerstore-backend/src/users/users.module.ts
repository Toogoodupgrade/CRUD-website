import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { TypeOrmModule } from '@nestjs/typeorm';  // เพิ่ม 
import { User } from './user.entity';  // เพิ่ม 

@Module({
  imports: [TypeOrmModule.forFeature([User])],  // เพิ่ม 
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule { }


