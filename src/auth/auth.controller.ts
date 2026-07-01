import { Controller, Body, Post, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from './auth.guard';
import { Req } from '@nestjs/common';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Post('login')
    login(@Body() loginDto: LoginDto) {
        return this.authService.login(loginDto);
    }

    @Get('publica')
    rotaPublica() {
        return {
            mensagem: 'Esta é uma rota pública. Qualquer pessoa pode acessar.',
        };
    }

    @UseGuards(AuthGuard)
    @Get('privada')
    rotaPrivada(@Req() req) {
        return {
            mensagem: 'Token válido! Bem-vindo à área protegida.',
            usuario: req.user,
        };
    }
}
