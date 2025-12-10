
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { UsersModule } from '../users/users.module';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule,
    UsersModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET') ?? 'default_secret',
        signOptions: {
          expiresIn: (config.get<string>('JWT_EXPIRE') ?? '1h') as any,
        },
      }),
      inject: [ConfigService],
    }),

  ],
  providers: [AuthService],
  controllers: [AuthController],
})
export class AuthModule { }
