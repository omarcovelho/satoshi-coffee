import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersModule } from 'src/users/users.module';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller';
import { LocalStrategy } from './strategies/local.strategy';
import { JwtStrategy } from './strategies/jwt.strategy';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MockStrategy } from './strategies/mock-jwt.strategy';
import { UsersService } from 'src/users/users.service';

@Module({
  imports: [
    ConfigModule,
    UsersModule,
    PassportModule,
    JwtModule.registerAsync({
        imports: [ConfigModule], // garante que o ConfigService está disponível
        inject: [ConfigService],
        useFactory: async (config: ConfigService) => ({
            secret: config.get('JWT_SECRET'),
            signOptions: { expiresIn: '1h' }
        })
    })
  ],
  providers: [
    AuthService,
    LocalStrategy, // <- PRECISA estar aqui
    {
      provide: 'ACTIVE_STRATEGY',
      inject: [ConfigService, UsersService],
      useFactory: (config: ConfigService, usersService: UsersService) => {
        const isMock = config.get('MOCK_AUTH') === 'true';
        console.log(`🔐 Using ${isMock ? 'MockStrategy' : 'JwtStrategy'}`);
        return isMock ? new MockStrategy(usersService) : new JwtStrategy();
      },
    }
  ],
  controllers: [AuthController]
})
export class AuthModule {
    constructor() {
    }
}
