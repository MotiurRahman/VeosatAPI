// dto/create-user.dto.ts

import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'Jane Doe' })
  @IsString()
  name: string;

  @ApiProperty({ minLength: 6, example: 'secret123' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ required: false, example: '221B Baker Street' })
  @IsOptional()
  @IsString()
  address?: string;

  @ApiProperty({ required: false, example: '+8801712345678' })
  @IsOptional()
  @IsString()
  number?: string;

  @ApiProperty({ example: 'jane@example.com' })
  @IsEmail()
  email: string;
}
