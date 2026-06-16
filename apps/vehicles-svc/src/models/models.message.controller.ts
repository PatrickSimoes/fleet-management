import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import {
  CreateModelDto,
  ModelsPatterns,
  PaginationQueryDto,
  UpdateModelDto,
} from '@app/contracts';
import { ModelsService } from './models.service';

@Controller()
export class ModelsMessageController {
  constructor(private readonly modelsService: ModelsService) {}

  @MessagePattern(ModelsPatterns.CREATE)
  create(@Payload() payload: { dto: CreateModelDto; createdBy: string }) {
    return this.modelsService.create(payload.dto, payload.createdBy);
  }

  @MessagePattern(ModelsPatterns.FIND_ALL)
  findAll(@Payload() query: PaginationQueryDto) {
    return this.modelsService.paginate(query);
  }

  @MessagePattern(ModelsPatterns.FIND_ONE)
  findOne(@Payload() payload: { id: string }) {
    return this.modelsService.findOne(payload.id);
  }

  @MessagePattern(ModelsPatterns.UPDATE)
  update(@Payload() payload: { id: string; dto: UpdateModelDto }) {
    return this.modelsService.update(payload.id, payload.dto);
  }

  @MessagePattern(ModelsPatterns.REMOVE)
  remove(@Payload() payload: { id: string }) {
    return this.modelsService.remove(payload.id);
  }
}
