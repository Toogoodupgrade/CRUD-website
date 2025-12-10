import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>
    ) { }
    // Read: Get all users 
    async findAll(): Promise<User[]> {
        return this.usersRepository.find();
    }
    // Read: Get one user by user_id
    async findOne(user_id: number): Promise<User> {
        const user = await this.usersRepository.findOneBy({ user_id });
        if (!user) {
            throw new NotFoundException(`User with user_id ${user_id} not found`);
        }
        return user;
    }
    // Create: Add new user 
    async create(user: User): Promise<User> {
        const exist = await this.usersRepository.findOne({
            where: { first_name: user.first_name }
        })
        if (exist) {
            throw new BadRequestException("UserName already exists")
        }
        const hashedPassword = await bcrypt.hash(user.password, 10)
        const newUser = this.usersRepository.create({
            ...user,
            password: hashedPassword
        })
        return this.usersRepository.save(newUser);
    }

    async update(user_id: number, user: Partial<User>): Promise<User> {
        const existingUser = await this.usersRepository.findOneBy({ user_id });
        if (!existingUser) {
            throw new NotFoundException(`User with user_id ${user_id} not found`);
        }

        if (user.password === "") {
            delete user.password;
        }

        if (user.password) {
            user.password = await bcrypt.hash(user.password, 10);
        }

        await this.usersRepository.update(user_id, user);

        const updatedUser = await this.usersRepository.findOneBy({ user_id });

        if (!updatedUser) {
            throw new NotFoundException(`User with user_id ${user_id} not found after update`);
        }

        return updatedUser;
    }

    // Delete: Remove user by user_id 
    async remove(user_id: number): Promise<void> {
        const existingUser = await this.usersRepository.findOneBy({ user_id });
        if (!existingUser) {
            throw new NotFoundException(`User with user_id ${user_id} not found`);
        }
        await this.usersRepository.delete(user_id);
    }

    async findByName(first_name: string) {
        return this.usersRepository.findOne({ where: { first_name } });
    }

}