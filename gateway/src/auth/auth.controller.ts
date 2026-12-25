import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiProperty, ApiResponse, ApiTags } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'admin@wisataku.com' })
  email: string;

  @ApiProperty({ example: 'password123' })
  password: string;
}

export class RegisterDto {
  @ApiProperty({ example: 'Budi Santoso' })
  nama: string;

  @ApiProperty({ example: 'budi@wisataku.com' })
  email: string;

  @ApiProperty({ example: 'password123' })
  password: string;
}

@ApiTags('Auth')
@Controller({ path: 'auth', version: '1' })
export class AuthController {
  @Post('register')
  @ApiOperation({ summary: 'Registrasi akun pengguna baru' })
  @ApiResponse({
    status: 201,
    description: 'Registrasi berhasil, akun pengguna telah dibuat.',
  })
  @ApiResponse({
    status: 400,
    description: 'Data registrasi tidak valid atau email sudah digunakan.',
  })
  register(@Body() dto: RegisterDto) {
    return {
      message: 'Registrasi berhasil',
      user: {
        nama: dto.nama,
        email: dto.email,
        role: 'user',
      },
    };
  }

  @Post('login')
  @ApiOperation({ summary: 'Login untuk mendapatkan token JWT' })
  @ApiResponse({
    status: 201,
    description: 'Login berhasil, mengembalikan access_token.',
  })
  login(@Body() dto: LoginDto) {
    return {
      access_token: 'contoh-jwt-token-wisataku',
      user: { email: dto.email, role: 'admin' },
    };
  }
}