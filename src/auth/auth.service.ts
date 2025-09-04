import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { JWT_TOKEN_VALIDITY } from 'src/helpers/constants';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UserService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    return await this.usersService.login(email, password);
  }

  async login(user: any) {
    // Create a payload containing user's email and user ID (sub: subject)
    const payload = {
      email: user?.email,
      sub: user?._id,
    };

    // Sign the payload to create an access token
    const access_token = this.jwtService.sign(payload);

    // Create a separate payload for the refresh token
    const refreshPayload = {
      email: user?.email,
      sub: user?._id,
    };

    // Sign the refresh payload to create a refresh token with a longer expiration
    const refresh_token = this.jwtService.sign(refreshPayload, {
      expiresIn: JWT_TOKEN_VALIDITY,
    });

    return {
      user,
      access_token,
      refresh_token,
    };
  }
}
