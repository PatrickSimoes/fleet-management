import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import {
  CreateVehicleDto,
  PaginationQueryDto,
  UpdateVehicleDto,
  VehiclesPatterns,
} from '@app/contracts';
import { VehiclesService } from './vehicles.service';

@Controller()
export class VehiclesMessageController {
  constructor(private readonly vehiclesService: VehiclesService) {}

  @MessagePattern(VehiclesPatterns.CREATE)
  create(@Payload() payload: { dto: CreateVehicleDto; createdBy: string }) {
    return this.vehiclesService.create(payload.dto, payload.createdBy);
  }

  @MessagePattern(VehiclesPatterns.FIND_ALL)
  findAll(@Payload() query: PaginationQueryDto) {
    return this.vehiclesService.paginate(query);
  }

  @MessagePattern(VehiclesPatterns.FIND_ONE)
  findOne(@Payload() payload: { id: string }) {
    return this.vehiclesService.findOne(payload.id);
  }

  @MessagePattern(VehiclesPatterns.UPDATE)
  update(@Payload() payload: { id: string; dto: UpdateVehicleDto }) {
    return this.vehiclesService.update(payload.id, payload.dto);
  }

  @MessagePattern(VehiclesPatterns.REMOVE)
  remove(@Payload() payload: { id: string }) {
    return this.vehiclesService.remove(payload.id);
  }
}
