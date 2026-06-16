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
  BrandsPatterns,
  CreateBrandDto,
  JwtPayload,
  PaginationQueryDto,
  UpdateBrandDto,
} from '@app/contracts';
import { VEHICLES_SERVICE } from '../rabbitmq/clients';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { rpcToHttp } from '../common/rpc-to-http';

@Controller('brands')
export class BrandsController {
  constructor(
    @Inject(VEHICLES_SERVICE) private readonly client: ClientProxy,
  ) {}

  @Post()
  create(@Body() dto: CreateBrandDto, @CurrentUser() user: JwtPayload) {
    return this.client
      .send(BrandsPatterns.CREATE, { dto, createdBy: user.sub })
      .pipe(rpcToHttp());
  }

  @Get()
  findAll(@Query() query: PaginationQueryDto) {
    return this.client.send(BrandsPatterns.FIND_ALL, query).pipe(rpcToHttp());
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.client.send(BrandsPatterns.FIND_ONE, { id }).pipe(rpcToHttp());
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateBrandDto) {
    return this.client
      .send(BrandsPatterns.UPDATE, { id, dto })
      .pipe(rpcToHttp());
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.client.send(BrandsPatterns.REMOVE, { id }).pipe(rpcToHttp());
  }
}
