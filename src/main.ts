import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { CustomLogger } from './common/logger/custom-logger/custom-logger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
  });
  await app.listen(process.env.BACKEND_PORT || 3000);
  console.log(`Server is running on port ${process.env.BACKEND_PORT || 3000}`);
  app.useLogger(new CustomLogger('Bootstrap'));
}


bootstrap();
