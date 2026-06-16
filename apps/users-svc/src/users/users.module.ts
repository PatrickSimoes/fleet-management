import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '@app/persistence';
import { UsersService } from './users.service';
import { UsersMessageController } from './users.message.controller';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersMessageController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
