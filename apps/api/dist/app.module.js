var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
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
let AppModule = class AppModule {
};
AppModule = __decorate([
    Module({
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
], AppModule);
export { AppModule };
//# sourceMappingURL=app.module.js.map