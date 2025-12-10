import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Orders } from './orders.entity';
@Injectable()
export class OrdersService {
    constructor(
        @InjectRepository(Orders)
        private ordersRepository: Repository<Orders>
    ) { }
    // Read: Get all orders 
    async findAll(): Promise<Orders[]> {
        return this.ordersRepository.find();
    }
    // Read: Get one order by order_order_id
    async findOne(order_id: number): Promise<Orders> {
        const order = await this.ordersRepository.findOneBy({ order_id });
        if (!order) {
            throw new NotFoundException(`Orders with order_id ${order_id} not found`);
        }
        return order;
    }
    // Create: Add new order 
    async create(order: Orders): Promise<Orders> {
        return this.ordersRepository.save(order);
    }
    // Update: Edit order by order_id 
    async update(order_id: number, order: Partial<Orders>): Promise<Orders> {
        const existingOrders = await this.ordersRepository.findOneBy({ order_id });
        if (!existingOrders) {
            throw new NotFoundException(`Orders with order_id ${order_id} not found`);
        }
        await this.ordersRepository.update(order_id, order);
        const updatedOrders = await this.ordersRepository.findOneBy({ order_id });
        if (!updatedOrders) {
            throw new NotFoundException(`Orders with order_id ${order_id} not found after update`);
        }
        return updatedOrders;
    }
    // Delete: Remove order by order_id 
    async remove(order_id: number): Promise<void> {
        const existingOrders = await this.ordersRepository.findOneBy({ order_id });
        if (!existingOrders) {
            throw new NotFoundException(`Orders with order_id ${order_id} not found`);
        }
        await this.ordersRepository.delete(order_id); // Ensure deletion is handled properly 
    }
}