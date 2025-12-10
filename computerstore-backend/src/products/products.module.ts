import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { TypeOrmModule } from '@nestjs/typeorm';  // เพิ่ม 
import { Product } from './product.entity';  // เพิ่ม 

@Module({
  imports: [TypeOrmModule.forFeature([Product])],  // เพิ่ม 
  controllers: [ProductsController],
  providers: [ProductsService]
})
export class ProductsModule { }


