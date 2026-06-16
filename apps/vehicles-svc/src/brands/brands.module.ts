import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Brand } from '@app/persistence';
import { BrandsService } from './brands.service';
import { BrandsMessageController } from './brands.message.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Brand])],
  controllers: [BrandsMessageController],
  providers: [BrandsService],
})
export class BrandsModule {}
