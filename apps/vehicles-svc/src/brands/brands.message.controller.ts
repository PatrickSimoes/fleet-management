import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import {
  BrandsPatterns,
  CreateBrandDto,
  PaginationQueryDto,
  UpdateBrandDto,
} from '@app/contracts';
import { BrandsService } from './brands.service';

@Controller()
export class BrandsMessageController {
  constructor(private readonly brandsService: BrandsService) {}

  @MessagePattern(BrandsPatterns.CREATE)
  create(@Payload() payload: { dto: CreateBrandDto; createdBy: string }) {
    return this.brandsService.create(payload.dto, payload.createdBy);
  }

  @MessagePattern(BrandsPatterns.FIND_ALL)
  findAll(@Payload() query: PaginationQueryDto) {
    return this.brandsService.paginate(query);
  }

  @MessagePattern(BrandsPatterns.FIND_ONE)
  findOne(@Payload() payload: { id: string }) {
    return this.brandsService.findOne(payload.id);
  }

  @MessagePattern(BrandsPatterns.UPDATE)
  update(@Payload() payload: { id: string; dto: UpdateBrandDto }) {
    return this.brandsService.update(payload.id, payload.dto);
  }

  @MessagePattern(BrandsPatterns.REMOVE)
  remove(@Payload() payload: { id: string }) {
    return this.brandsService.remove(payload.id);
  }
}
