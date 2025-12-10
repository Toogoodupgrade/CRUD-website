import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Param,
    Body,
} from '@nestjs/common';
import { OrdersService } from './orders.service'; 
import { Orders } from './orders.entity';
@Controller('orders') // Base URL: /orders 
export class OrdersController {
    constructor(private readonly ordersService: OrdersService) { }
    @Get() // GET /orders - Get all 

    findAll(): Promise<Orders[]> {
        return this.ordersService.findAll();
    }
    @Get(':id') // GET /orders/:id - Get one 

    findOne(@Param('id') id: string): Promise<Orders> {
        return this.ordersService.findOne(parseInt(id));
    }
    @Post() // POST /orders - Create 
    create(@Body() order: Orders): Promise<Orders> {
        return this.ordersService.create(order);
    }
    @Put(':id') // PUT /orders/:id - Update 
    update(@Param('id') id: string, @Body() order: Orders): Promise<Orders> {
        return this.ordersService.update(parseInt(id), order);
    }
    @Delete(':id') // DELETE /orders/:id - Delete 
    remove(@Param('id') id: string): Promise<void> {
        return this.ordersService.remove(parseInt(id));
    }
}