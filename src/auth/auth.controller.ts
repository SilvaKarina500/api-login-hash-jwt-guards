import { Controller, Body, Post, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from './auth.guard';
import { Req } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Autenticação')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }
  

    // Endpoint post para auth/login
    // Recebe o emnail e senha para tentar autenticar o usuário
    @Post('login')
    @ApiOperation({ summary: 'Realizar login do usuario'})
    @ApiResponse({ status: 200, description: 'Login realizado com sucesso'})
    @ApiResponse({ status: 401, description: 'E-mail ou senha inválidos'})
    login(@Body() loginDto: LoginDto) {
        return this.authService.login(loginDto);
    }

    @Get('publica')
    @ApiOperation({ summary: 'Acessar a rota pública'})
    @ApiResponse({ status: 200, description: 'Rota acessada com sucesso'})
    rotaPublica() {
        return {
            mensagem: 'Esta é uma rota pública. Qualquer pessoa pode acessar.',
        };
    }

    @UseGuards(AuthGuard)
    @Get('privada')
    @ApiBearerAuth('access-token')
    @ApiOperation({ summary: 'Acessar rota privada'})
    @ApiResponse({ status: 200, description: 'Acesso autorizado'})
    @ApiResponse({ status: 401, description: 'Token inválido ou ausente'})
    rotaPrivada(@Req() req) {
        return {
            mensagem: 'Token válido! Bem-vindo à área protegida.',
            usuario: req.user,
        };
    }
}
