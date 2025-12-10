import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { TypeOrmModule } from '@nestjs/typeorm';  // เพิ่ม 
import { Orders } from './orders.entity';  // เพิ่ม 

@Module({
  imports: [TypeOrmModule.forFeature([Orders])],  // เพิ่ม 
  controllers: [OrdersController],
  providers: [OrdersService]
})
export class OrdersModule { }


