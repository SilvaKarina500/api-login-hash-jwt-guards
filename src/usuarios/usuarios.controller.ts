import { Controller, Body, Post } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';


@ApiTags('Usuarios')
@Controller('usuarios')
export class UsuariosController {
    //Injetamos o usuariosService para acessar a regra de cadastro
    constructor(private usuariosService:UsuariosService){}

    //Requisição do tipo post para a rota usuarios
    @Post()
    @ApiOperation({ summary: 'Cadastrar um novo usuario'})
    @ApiResponse({ status: 201, description: 'Usuario cadastrado com sucesso'})
    @ApiResponse({ status: 400, description: 'Dados invalidos'})
    criar(@Body() createUsuarioDto:CreateUsuarioDto) {
        return this.usuariosService.criar(createUsuarioDto);
    }

}
