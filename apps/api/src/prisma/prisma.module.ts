import { Global, Module } from '@nestjs/common';
import { PrismaClient } from '@tcac/db';

/**
 * Глобальный модуль доступа к базе данных (синглтон PrismaClient).
 * Провайдер — сам класс PrismaClient, чтобы работал DI по типу.
 */
@Global()
@Module({
  providers: [{ provide: PrismaClient, useValue: new PrismaClient() }],
  exports: [PrismaClient],
})
export class PrismaModule {}
