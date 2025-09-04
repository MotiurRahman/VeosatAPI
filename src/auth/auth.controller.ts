import { Controller, Post, UseGuards, Request } from '@nestjs/common';

import { AuthService } from './auth.service';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { ApiBody } from '@nestjs/swagger';
import { LogInDto } from './dto/login.dto';
import { Public } from 'src/helpers/public_metadata.decorator';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @UseGuards(LocalAuthGuard)
  @Public()
  @ApiBody({ type: LogInDto })
  @Post('/login')
  async userLogin(@Request() req: any) {
    return this.authService.login(req.user);
  }
}
