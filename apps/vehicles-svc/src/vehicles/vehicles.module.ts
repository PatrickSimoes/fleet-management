import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Vehicle } from '@app/persistence';
import { VehiclesService } from './vehicles.service';
import { VehiclesMessageController } from './vehicles.message.controller';
import { VehiclesConsumer } from './vehicles.consumer';

@Module({
  imports: [TypeOrmModule.forFeature([Vehicle])],
  controllers: [VehiclesMessageController, VehiclesConsumer],
  providers: [VehiclesService],
})
export class VehiclesModule {}
