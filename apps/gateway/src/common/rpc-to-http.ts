import { HttpException, HttpStatus } from '@nestjs/common';
import { catchError } from 'rxjs/operators';
import { isRpcErrorEnvelope, RpcErrorEnvelope } from '@app/contracts';

/**
 * Operador para os controllers de encaminhamento do gateway. Converte o
 * `RpcErrorEnvelope` que vem de um microserviço (via RabbitMQ) de volta num
 * `HttpException`, preservando o status original. O AllExceptionsFilter então
 * formata a resposta HTTP normalmente. Erros sem envelope (timeout, serviço
 * fora) viram 500.
 *
 * O transporte RMQ do Nest entrega o erro embrulhado como `{ error, message }`,
 * então o envelope pode vir na raiz ou em `err.error`.
 */
function extractEnvelope(err: unknown): RpcErrorEnvelope | null {
  if (isRpcErrorEnvelope(err)) {
    return err;
  }
  if (
    typeof err === 'object' &&
    err !== null &&
    isRpcErrorEnvelope((err as { error?: unknown }).error)
  ) {
    return (err as { error: RpcErrorEnvelope }).error;
  }
  return null;
}

export function rpcToHttp<T>() {
  return catchError<T, never>((err: unknown) => {
    const envelope = extractEnvelope(err);
    if (envelope) {
      throw new HttpException(
        { message: envelope.message, error: envelope.error },
        envelope.statusCode,
      );
    }
    throw new HttpException(
      'Erro interno do servidor',
      HttpStatus.INTERNAL_SERVER_ERROR,
    );
  });
}
