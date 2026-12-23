import { Module } from '@nestjs/common';
import { CasesController } from './cases.controller.js';
import { CasesService } from './cases.service.js';

/**
 * Модуль управления тест-кейсами.
 */
@Module({
  controllers: [CasesController],
  providers: [CasesService],
})
export class CasesModule {}
