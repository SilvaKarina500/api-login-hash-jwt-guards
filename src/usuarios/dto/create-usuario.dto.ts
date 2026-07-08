import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUsuarioDto {
 
    @ApiProperty({
        example: 'Karina',
        description: 'Nome do usuario'
    })
    @IsString()
    @IsNotEmpty()
    nome!: string;

     @ApiProperty({
        example: 'Karina@gmail.com',
        description: 'Email do usuario'
    })

    @IsEmail()
    @IsNotEmpty()
    email!:string;

     @ApiProperty({
        example: '123456',
        description: 'Senha do usuario'
    })

    @IsString()
    @IsNotEmpty()
    @MinLength(6)
    senha!:string;
}