import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Param,
    Body,
    Patch,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { Product } from './product.entity';
@Controller('products') // Base URL: /products 
export class ProductsController {
    constructor(private readonly productsService: ProductsService) { }
    @Get() // GET /products - Get all 

    findAll(): Promise<Product[]> {
        return this.productsService.findAll();
    }
    @Get(':id') // GET /products/:id - Get one 

    findOne(@Param('id') id: string): Promise<Product> {
        return this.productsService.findOne(parseInt(id));
    }
    @Post() // POST /products - Create 
    create(@Body() product: Product): Promise<Product> {
        return this.productsService.create(product);
    }
    @Put(':id') // PUT /products/:id - Update 
    update(@Param('id') id: string, @Body() product: Product): Promise<Product> {
        return this.productsService.update(parseInt(id), product);
    }
    @Delete(':id') // DELETE /products/:id - Delete 
    remove(@Param('id') id: string): Promise<void> {
        return this.productsService.remove(parseInt(id));
    }
    @Patch('reduce-stock/:id')
    async reduceStock(
        @Param('id') id: number,
        @Body('amount') amount: number
    ) {
        return this.productsService.reduceStock(id, amount);
    }
}