import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { AuthPatterns, LoginDto } from '@app/contracts';
import { AuthService } from './auth.service';

@Controller()
export class AuthMessageController {
  constructor(private readonly authService: AuthService) {}

  @MessagePattern(AuthPatterns.LOGIN)
  signIn(@Payload() payload: LoginDto) {
    return this.authService.signIn(payload.email, payload.password);
  }
}
