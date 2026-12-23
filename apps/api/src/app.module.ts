import { Module } from '@nestjs/common';

import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';
import { ProjectsModule } from './projects/projects.module.js';
import { CasesModule } from './cases/cases.module.js';
import { PlansModule } from './plans/plans.module.js';
import { RunsModule } from './runs/runs.module.js';
import { HealthModule } from './health/health.module.js';

/**
 * Корневой модуль QA Platform API.
 *
 * Подключает функциональные модули приложения.
 */
@Module({
  imports: [
    PrismaModule,
    AuthModule,
    ProjectsModule,
    CasesModule,
    PlansModule,
    RunsModule,
    HealthModule,
  ],
})
export class AppModule {}