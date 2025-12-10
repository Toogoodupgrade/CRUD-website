import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService
    ) { }

    async validateUser(first_name: string, password: string) {
        const user = await this.usersService.findByName(first_name);
        if (!user) throw new UnauthorizedException("User not found");

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) throw new UnauthorizedException("Password incorrect");

        const { password: _, ...safeUser } = user;
        // console.log("Plain:", password);
        // console.log("Hash:", user.password);
        // console.log("Compare result:", await bcrypt.compare(password, user.password));
        return safeUser;
    }

    async login(first_name: string, password: string) {
        const user = await this.validateUser(first_name, password);

        const token = this.jwtService.sign({
            user_id: user.user_id,
            role: user.role,
        });

        return {
            user,
            token,
        };
    }
}
