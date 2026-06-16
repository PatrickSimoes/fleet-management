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
  CreateModelDto,
  JwtPayload,
  ModelsPatterns,
  PaginationQueryDto,
  UpdateModelDto,
} from '@app/contracts';
import { VEHICLES_SERVICE } from '../rabbitmq/clients';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { rpcToHttp } from '../common/rpc-to-http';

@Controller('models')
export class ModelsController {
  constructor(
    @Inject(VEHICLES_SERVICE) private readonly client: ClientProxy,
  ) {}

  @Post()
  create(@Body() dto: CreateModelDto, @CurrentUser() user: JwtPayload) {
    return this.client
      .send(ModelsPatterns.CREATE, { dto, createdBy: user.sub })
      .pipe(rpcToHttp());
  }

  @Get()
  findAll(@Query() query: PaginationQueryDto) {
    return this.client.send(ModelsPatterns.FIND_ALL, query).pipe(rpcToHttp());
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.client.send(ModelsPatterns.FIND_ONE, { id }).pipe(rpcToHttp());
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateModelDto) {
    return this.client
      .send(ModelsPatterns.UPDATE, { id, dto })
      .pipe(rpcToHttp());
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.client.send(ModelsPatterns.REMOVE, { id }).pipe(rpcToHttp());
  }
}
