import {
  // Interface que define se uma requisição pode ou não continuar.
  CanActivate,
  // Permite acessar informações da requisição, resposta e outros dados da execução.
  ExecutionContext,
  // Indica que esta classe pode ser injetada pelo sistema de dependência do NestJS.
  Injectable,
  // Exceção utilizada para retornar erro 401 (Unauthorized).
  UnauthorizedException,
} from '@nestjs/common';

// Serviço responsável por validar o JWT.
import { JwtService } from '@nestjs/jwt';

// Tipagem da requisição HTTP.
import { Request } from 'express';

@Injectable()
export class AuthGuard implements CanActivate {

  // Recebe o JwtService por injeção de dependência.
  constructor(private jwtService: JwtService) {}

  // Método executado automaticamente sempre que uma rota protegida recebe uma requisição.
  async canActivate(context: ExecutionContext): Promise<boolean> {

    // Obtém a requisição HTTP atual.
    const request = context.switchToHttp().getRequest<Request>();

    // Tenta extrair o token enviado no Header Authorization.
    const token = this.extrairToken(request);

    // Caso nenhum token seja enviado, bloqueia imediatamente o acesso.
    if (!token) {
      throw new UnauthorizedException('Token não informado');
    }

    try {

      // Valida o token utilizando a mesma chave secreta usada para gerá-lo.
      const payload = await this.jwtService.verifyAsync(token, {
        secret: process.env.JWT_SECRET,
      });

      // Se o token for válido, armazena as informações
      // do usuário dentro da requisição.
      // Essas informações poderão ser utilizadas
      // posteriormente pelo Controller.
      request['user'] = payload;

    } catch {

      // Se ocorrer qualquer erro durante a validação, significa que o token é inválido ou expirou.
      throw new UnauthorizedException('Token inválido');
    }

    // Se chegou até aqui, a requisição pode continuar.
    return true;
  }

  // Método responsável por extrair apenas o token enviado no cabeçalho Authorization.
  private extrairToken(request: Request): string | undefined {

    // Obtém o valor do Header Authorization.
    const authHeader = request.headers.authorization;

    // Caso o Header não exista, retorna undefined.
    if (!authHeader) {
      return undefined;
    }

    // Divide o conteúdo em duas partes: Bearer TOKEN
    const [tipo, token] = authHeader.split(' ');

    // Verifica se o tipo informado é "Bearer".
    // Se for, retorna apenas o token.
    // Caso contrário, retorna undefined.
    return tipo === 'Bearer' ? token : undefined;
  }
}