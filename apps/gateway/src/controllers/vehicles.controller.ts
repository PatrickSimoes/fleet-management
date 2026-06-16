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
  CreateVehicleDto,
  JwtPayload,
  PaginationQueryDto,
  UpdateVehicleDto,
  VehiclesPatterns,
} from '@app/contracts';
import { VEHICLES_SERVICE } from '../rabbitmq/clients';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { rpcToHttp } from '../common/rpc-to-http';

@Controller('vehicles')
export class VehiclesController {
  constructor(
    @Inject(VEHICLES_SERVICE) private readonly client: ClientProxy,
  ) {}

  @Post()
  create(
    @Body() dto: CreateVehicleDto,
    @CurrentUser() user: JwtPayload,
  ) {
    return this.client
      .send(VehiclesPatterns.CREATE, { dto, createdBy: user.sub })
      .pipe(rpcToHttp());
  }

  @Get()
  findAll(@Query() query: PaginationQueryDto) {
    return this.client.send(VehiclesPatterns.FIND_ALL, query).pipe(rpcToHttp());
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.client.send(VehiclesPatterns.FIND_ONE, { id }).pipe(rpcToHttp());
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateVehicleDto) {
    return this.client
      .send(VehiclesPatterns.UPDATE, { id, dto })
      .pipe(rpcToHttp());
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.client.send(VehiclesPatterns.REMOVE, { id }).pipe(rpcToHttp());
  }
}
