import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common'; 
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  //Perrmite que o frontend acesse a API
  app.enableCors();
  // Ativa as validações dos DTOs
  app.useGlobalPipes(new ValidationPipe());

  

const config = new DocumentBuilder()
.setTitle('API de Cadastro e Login')
.setDescription('Documentação da API de autenticação desenvolvida na UC7')
.setVersion('1.0')
.addBasicAuth(
  {
    type: 'http',
    scheme: 'bearer',
    bearerFormat: 'JWT',
    name:'Authorization',
    in: 'header'

  },
  'access-token'
)
.build();
const document = SwaggerModule.createDocument(app, config);
SwaggerModule.setup('api-docs', app, document);


  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
