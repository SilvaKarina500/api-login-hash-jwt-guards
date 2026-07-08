import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {

    @ApiProperty({
        example: 'karina@gmail.com',
        description: 'E-mail do usuário'
    })



    @IsEmail()
    @IsNotEmpty()
    email!:string;

    @ApiProperty({
        example: '123456',
        description: 'Senha do usuário'
    })

    @IsString()
    @IsNotEmpty()
    senha!:string;
}