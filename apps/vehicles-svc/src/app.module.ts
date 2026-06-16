import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseModule, User } from '@app/persistence';
import { RedisModule } from './redis/redis.module';
import { RabbitmqModule } from './rabbitmq/rabbitmq.module';
import { VehiclesModule } from './vehicles/vehicles.module';
import { ModelsModule } from './models/models.module';
import { BrandsModule } from './brands/brands.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    DatabaseModule,
    // User precisa estar registrado na conexão para resolver a relação
    // createdByUser de BaseEntity em Brand/Model/Vehicle.
    TypeOrmModule.forFeature([User]),
    RedisModule,
    RabbitmqModule,
    VehiclesModule,
    ModelsModule,
    BrandsModule,
  ],
})
export class AppModule {}
