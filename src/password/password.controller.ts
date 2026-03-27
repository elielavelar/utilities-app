import { Body, Controller, Post } from '@nestjs/common';
import { PasswordService } from './password.service';
import { PasswordOptionsDto } from './dto/password-options.dto';

@Controller('password')
export class PasswordController {
  constructor(private readonly passwordService: PasswordService) {}

  @Post()
  generate(@Body() passwordOptionsDto: PasswordOptionsDto) {
    return this.passwordService.generate(passwordOptionsDto);
  }
}
