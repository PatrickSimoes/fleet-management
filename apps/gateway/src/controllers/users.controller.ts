import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import {
  CreateUserDto,
  JwtPayload,
  PaginationQueryDto,
  UpdateUserDto,
  UsersPatterns,
} from '@app/contracts';
import { USERS_SERVICE } from '../rabbitmq/clients';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { rpcToHttp } from '../common/rpc-to-http';

@Controller('users')
export class UsersController {
  constructor(@Inject(USERS_SERVICE) private readonly client: ClientProxy) {}

  @Post()
  create(@Body() dto: CreateUserDto, @CurrentUser() user: JwtPayload) {
    return this.client
      .send(UsersPatterns.CREATE, { dto, createdBy: user.sub })
      .pipe(rpcToHttp());
  }

  @Get()
  findAll(@Query() query: PaginationQueryDto) {
    return this.client.send(UsersPatterns.FIND_ALL, query).pipe(rpcToHttp());
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.client.send(UsersPatterns.FIND_ONE, { id }).pipe(rpcToHttp());
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.client.send(UsersPatterns.UPDATE, { id, dto }).pipe(rpcToHttp());
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.client.send(UsersPatterns.REMOVE, { id }).pipe(rpcToHttp());
  }
}
