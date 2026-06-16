import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ServiceRpcExceptionFilter } from '@app/contracts';
import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const queue = process.env.VEHICLES_QUEUE ?? 'vehicles_queue';

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: [process.env.RABBITMQ_URI as string],
        queue,
        noAck: false,
        queueOptions: {
          durable: true,
          deadLetterExchange: `${queue}.dlx`,
          deadLetterRoutingKey: `${queue}.dlq`,
        },
      },
    },
  );

  app.useGlobalFilters(new ServiceRpcExceptionFilter());

  await app.listen();
  Logger.log(`vehicles-svc ouvindo a fila '${queue}'`, 'Bootstrap');
}

void bootstrap();
