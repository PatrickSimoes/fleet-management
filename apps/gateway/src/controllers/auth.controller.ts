import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Inject,
  Post,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { AuthPatterns, LoginDto } from '@app/contracts';
import { USERS_SERVICE } from '../rabbitmq/clients';
import { Public } from '../common/decorators/public.decorator';
import { rpcToHttp } from '../common/rpc-to-http';

@Controller('auth')
export class AuthController {
  constructor(@Inject(USERS_SERVICE) private readonly client: ClientProxy) {}

  @Public()
  @HttpCode(HttpStatus.OK)
  @Post('login')
  signIn(@Body() dto: LoginDto) {
    return this.client.send(AuthPatterns.LOGIN, dto).pipe(rpcToHttp());
  }
}
