import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';
@Injectable()
export class ProductsService {
    constructor(
        @InjectRepository(Product)
        private productsRepository: Repository<Product>
    ) { }
    // Read: Get all products 
    async findAll(): Promise<Product[]> {
        return this.productsRepository.find();
    }
    // Read: Get one product by product_product_id
    async findOne(product_id: number): Promise<Product> {
        const product = await this.productsRepository.findOneBy({ product_id });
        if (!product) {
            throw new NotFoundException(`Product with product_id ${product_id} not found`);
        }
        return product;
    }
    // Create: Add new product 
    async create(product: Product): Promise<Product> {
        return this.productsRepository.save(product);
    }
    // Update: Edit product by product_id 
    async update(product_id: number, product: Partial<Product>): Promise<Product> {
        const existingProduct = await this.productsRepository.findOneBy({ product_id });
        if (!existingProduct) {
            throw new NotFoundException(`Product with product_id ${product_id} not found`);
        }
        await this.productsRepository.update(product_id, product);
        const updatedProduct = await this.productsRepository.findOneBy({ product_id });
        if (!updatedProduct) {
            throw new NotFoundException(`Product with product_id ${product_id} not found after update`);
        }
        return updatedProduct;
    }
    async reduceStock(productId: number, amount: number): Promise<Product> {
        const product = await this.productsRepository.findOne({ where: { product_id: productId } });
        if (!product) {
            throw new Error("Product not found");
        }
        if (product.quantity < amount) {
            throw new Error("Not enough stock");
        }
        product.quantity -= amount;
        return this.productsRepository.save(product);
    }
    // Delete: Remove product by product_id 
    async remove(product_id: number): Promise<void> {
        const existingProduct = await this.productsRepository.findOneBy({ product_id });
        if (!existingProduct) {
            throw new NotFoundException(`Product with product_id ${product_id} not found`);
        }
        await this.productsRepository.delete(product_id); // Ensure deletion is handled properly 
    }
}