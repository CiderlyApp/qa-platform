import { Module } from '@nestjs/common';
import { RunsController } from './runs.controller.js';
import { RunsService } from './runs.service.js';

/**
 * Модуль прогонов тестов.
 */
@Module({
  controllers: [RunsController],
  providers: [RunsService],
})
export class RunsModule {}
