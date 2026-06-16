import { Global, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { FLEET_SERVICE } from './rabbitmq.constants';

/**
 * Cliente usado pelo vehicles-svc para emitir eventos de domínio
 * (vehicle.created/updated/deleted) na própria fila, onde o VehiclesConsumer
 * (@EventPattern) os consome — demonstrando pub/sub interno ao serviço.
 */
@Global()
@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: FLEET_SERVICE,
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (config: ConfigService) => {
          const queue = config.get<string>('VEHICLES_QUEUE') ?? 'vehicles_queue';
          return {
            transport: Transport.RMQ,
            options: {
              urls: [config.get<string>('RABBITMQ_URI') as string],
              queue,
              queueOptions: {
                durable: true,
                deadLetterExchange: `${queue}.dlx`,
                deadLetterRoutingKey: `${queue}.dlq`,
              },
            },
          };
        },
      },
    ]),
  ],
  exports: [ClientsModule],
})
export class RabbitmqModule {}
