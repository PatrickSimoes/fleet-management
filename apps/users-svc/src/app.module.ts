import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseModule, User } from '@app/persistence';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    DatabaseModule,
    // User precisa estar registrado na conexão para resolver a relação
    // createdByUser de BaseEntity, mesmo sem repositório próprio aqui.
    TypeOrmModule.forFeature([User]),
    UsersModule,
    AuthModule,
  ],
})
export class AppModule {}
