import './polyfill-crypto'; 
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';


dotenv.config();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  const port = process.env.APP_PORT || 3000;
  await app.listen(port);
  console.log(`Listening on http://localhost:${port}/api`);
}
bootstrap();
