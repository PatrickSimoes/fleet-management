import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import {
  CreateUserDto,
  PaginationQueryDto,
  UpdateUserDto,
  UsersPatterns,
} from '@app/contracts';
import { UsersService } from './users.service';

@Controller()
export class UsersMessageController {
  constructor(private readonly usersService: UsersService) {}

  @MessagePattern(UsersPatterns.CREATE)
  create(@Payload() payload: { dto: CreateUserDto; createdBy: string }) {
    return this.usersService.create(payload.dto, payload.createdBy);
  }

  @MessagePattern(UsersPatterns.FIND_ALL)
  findAll(@Payload() query: PaginationQueryDto) {
    return this.usersService.paginate(query);
  }

  @MessagePattern(UsersPatterns.FIND_ONE)
  findOne(@Payload() payload: { id: string }) {
    return this.usersService.findOne(payload.id);
  }

  @MessagePattern(UsersPatterns.UPDATE)
  update(@Payload() payload: { id: string; dto: UpdateUserDto }) {
    return this.usersService.update(payload.id, payload.dto);
  }

  @MessagePattern(UsersPatterns.REMOVE)
  remove(@Payload() payload: { id: string }) {
    return this.usersService.remove(payload.id);
  }

  @MessagePattern(UsersPatterns.FIND_BY_EMAIL)
  findByEmail(@Payload() payload: { email: string }) {
    return this.usersService.findByEmail(payload.email);
  }
}
