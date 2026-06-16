/**
 * Envelope serializável de erro que cruza o RabbitMQ entre um microserviço e o
 * gateway. Os microserviços relançam exceções como `RpcException(envelope)` e o
 * gateway reconstrói o `HttpException` correspondente a partir dele, preservando
 * o status HTTP original (ex.: 409) em vez de cair num 500 genérico.
 */
export interface RpcErrorEnvelope {
  __isRpcError: true;
  statusCode: number;
  message: string | string[];
  error: string;
}

export function isRpcErrorEnvelope(value: unknown): value is RpcErrorEnvelope {
  return (
    typeof value === 'object' &&
    value !== null &&
    (value as { __isRpcError?: unknown }).__isRpcError === true
  );
}
