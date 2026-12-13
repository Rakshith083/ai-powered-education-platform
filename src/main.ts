import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { CustomLogger } from './common/logger/custom-logger/custom-logger';

async function bootstrap() {
  const logger = new CustomLogger('Bootstrap');
  const port = process.env.BACKEND_PORT || 3000;
  const app = await NestFactory.create(AppModule, {
    logger: logger
  });
  app.useLogger(logger);
  app.setGlobalPrefix('api');
  await app.listen(port);
  logger.log(`Server is running on port ${port}`);
}


bootstrap();
