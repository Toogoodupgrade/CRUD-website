import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Param,
    Body,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './user.entity';
@Controller('users') // Base URL: /users 
export class UsersController {
    constructor(private readonly usersService: UsersService) { }
    @Get() // GET /users - Get all 

    findAll(): Promise<User[]> {
        return this.usersService.findAll();
    }
    @Get(':id') // GET /users/:id - Get one 

    findOne(@Param('id') id: string): Promise<User> {
        return this.usersService.findOne(parseInt(id));
    }
    @Post() // POST /users - Create 
    create(@Body() user: User): Promise<User> {
        return this.usersService.create(user);
    }
    @Put(':id') // PUT /users/:id - Update 
    update(@Param('id') id: string, @Body() user: User): Promise<User> {
        return this.usersService.update(parseInt(id), user);
    }
    @Delete(':id') // DELETE /users/:id - Delete 
    remove(@Param('id') id: string): Promise<void> {
        return this.usersService.remove(parseInt(id));
    }
}