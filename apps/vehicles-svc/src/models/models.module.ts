import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Model, Vehicle } from '@app/persistence';
import { ModelsService } from './models.service';
import { ModelsMessageController } from './models.message.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Model, Vehicle])],
  controllers: [ModelsMessageController],
  providers: [ModelsService],
})
export class ModelsModule {}
