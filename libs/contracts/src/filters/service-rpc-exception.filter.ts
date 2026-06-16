import {
  ArgumentsHost,
  Catch,
  HttpException,
  RpcExceptionFilter,
} from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { Observable, throwError } from 'rxjs';
import { RpcErrorEnvelope } from '../errors/rpc-error';

/**
 * Filtro global dos microserviços. Captura qualquer exceção lançada num
 * `@MessagePattern`/`@EventPattern`, normaliza para um `RpcErrorEnvelope` e a
 * relança como `RpcException`, cujo payload JSON cruza o RabbitMQ intacto. O
 * gateway então reconstrói o `HttpException` correspondente (ver `rpcToHttp`).
 */
@Catch()
export class ServiceRpcExceptionFilter implements RpcExceptionFilter {
  catch(exception: unknown, _host: ArgumentsHost): Observable<never> {
    return throwError(() => new RpcException(this.toEnvelope(exception)));
  }

  private toEnvelope(exception: unknown): RpcErrorEnvelope {
    if (exception instanceof HttpException) {
      const res = exception.getResponse();
      if (typeof res === 'string') {
        return {
          __isRpcError: true,
          statusCode: exception.getStatus(),
          message: res,
          error: exception.name,
        };
      }

      const { message, error } = res as {
        message?: string | string[];
        error?: string;
      };
      return {
        __isRpcError: true,
        statusCode: exception.getStatus(),
        message: message ?? exception.message,
        error: error ?? exception.name,
      };
    }

    return {
      __isRpcError: true,
      statusCode: 500,
      message: 'Erro interno do serviço',
      error: 'Internal Server Error',
    };
  }
}
