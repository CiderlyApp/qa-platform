import { Global, Module } from '@nestjs/common';
import { getPrismaClient } from '@tcac/db';

/**
 * Глобальный модуль доступа к базе данных (синглтон PrismaClient).
 */
@Global()
@Module({
  providers: [
    {
      provide: 'PRISMA',
      useFactory: () => getPrismaClient(),
    },
  ],
  exports: ['PRISMA'],
})
export class PrismaModule {}
