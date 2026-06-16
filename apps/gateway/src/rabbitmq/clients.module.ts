import { Global, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { USERS_SERVICE, VEHICLES_SERVICE } from './clients';

function rmqOptions(uri: string, queue: string) {
  return {
    transport: Transport.RMQ as const,
    options: {
      urls: [uri],
      queue,
      queueOptions: {
        durable: true,
        deadLetterExchange: `${queue}.dlx`,
        deadLetterRoutingKey: `${queue}.dlq`,
      },
    },
  };
}

@Global()
@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: VEHICLES_SERVICE,
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (config: ConfigService) =>
          rmqOptions(
            config.get<string>('RABBITMQ_URI') as string,
            config.get<string>('VEHICLES_QUEUE') ?? 'vehicles_queue',
          ),
      },
      {
        name: USERS_SERVICE,
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (config: ConfigService) =>
          rmqOptions(
            config.get<string>('RABBITMQ_URI') as string,
            config.get<string>('USERS_QUEUE') ?? 'users_queue',
          ),
      },
    ]),
  ],
  exports: [ClientsModule],
})
export class GatewayClientsModule {}
