import { ApiProperty, ApiHideProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsStrongPassword } from 'class-validator';
import { Transform } from 'class-transformer';

export class LogInDto {
  @ApiProperty({ example: 'motiur2@gmail.com' })
  @Transform(({ value }) => String(value).trim().toLowerCase())
  @IsNotEmpty({ message: 'Email Address is required' })
  @IsEmail(undefined, {
    message: 'Email Address must be a valid email',
  })
  email: string;

  @ApiProperty({ example: 'secret123' })
  @IsNotEmpty({ message: 'Password is required' })
  @IsStrongPassword(
    {
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    },
    {
      message:
        'Password must be at least 8 characters and include uppercase, lowercase, number, and symbol.',
    },
  )
  password: string;

  @ApiHideProperty()
  user?: any;
}
