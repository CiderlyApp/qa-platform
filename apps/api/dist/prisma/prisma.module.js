var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Global, Module } from '@nestjs/common';
import { PrismaClient } from '@tcac/db';
/**
 * Глобальный модуль доступа к базе данных (синглтон PrismaClient).
 * Провайдер — сам класс PrismaClient, чтобы работал DI по типу.
 */
let PrismaModule = class PrismaModule {
};
PrismaModule = __decorate([
    Global(),
    Module({
        providers: [{ provide: PrismaClient, useValue: new PrismaClient() }],
        exports: [PrismaClient],
    })
], PrismaModule);
export { PrismaModule };
//# sourceMappingURL=prisma.module.js.map