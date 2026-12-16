import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AppConfig } from './app.config.provider';
import { DevLogger } from './logger/dev.logger';
import { JsonLogger } from './logger/json.logger';
import { TskvLogger } from './logger/tskv.logger';

const loggers = { dev: DevLogger, json: JsonLogger, tskv: TskvLogger };

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  app.setGlobalPrefix('api/afisha');
  app.enableCors();

  const Logger =
    loggers[process.env.LOGGER as keyof typeof loggers] ?? DevLogger;
  app.useLogger(new Logger());

  const config = app.get<AppConfig>('CONFIG');
  await app.listen(config.port);
}
bootstrap();
