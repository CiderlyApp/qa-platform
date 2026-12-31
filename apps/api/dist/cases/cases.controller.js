var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Get, Param, Patch, Post, Query, Request, UseGuards, } from '@nestjs/common';
import { CasesService, createCaseSchema, updateCaseSchema } from './cases.service.js';
import { JwtAuthGuard } from '../common/auth/jwt-auth.guard.js';
/**
 * Контроллер тест-кейсов.
 */
let CasesController = class CasesController {
    cases;
    constructor(cases) {
        this.cases = cases;
    }
    async list(req, projectId, search, status, priority, take, skip) {
        return this.cases.list(req.user.organizationId, projectId, {
            search,
            status,
            priority,
            take: take ? Number(take) : undefined,
            skip: skip ? Number(skip) : undefined,
        });
    }
    create(req, projectId, body) {
        return this.cases.create(req.user.organizationId, projectId, body);
    }
    get(req, caseId) {
        return this.cases.get(req.user.organizationId, caseId);
    }
    update(req, caseId, body) {
        return this.cases.update(req.user.organizationId, caseId, body);
    }
    archive(req, caseId) {
        return this.cases.archive(req.user.organizationId, caseId);
    }
};
__decorate([
    Get('projects/:projectId/cases'),
    __param(0, Request()),
    __param(1, Param('projectId')),
    __param(2, Query('search')),
    __param(3, Query('status')),
    __param(4, Query('priority')),
    __param(5, Query('take')),
    __param(6, Query('skip')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String, String, String, String]),
    __metadata("design:returntype", Promise)
], CasesController.prototype, "list", null);
__decorate([
    Post('projects/:projectId/cases'),
    __param(0, Request()),
    __param(1, Param('projectId')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], CasesController.prototype, "create", null);
__decorate([
    Get('cases/:caseId'),
    __param(0, Request()),
    __param(1, Param('caseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], CasesController.prototype, "get", null);
__decorate([
    Patch('cases/:caseId'),
    __param(0, Request()),
    __param(1, Param('caseId')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], CasesController.prototype, "update", null);
__decorate([
    Post('cases/:caseId/archive'),
    __param(0, Request()),
    __param(1, Param('caseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], CasesController.prototype, "archive", null);
CasesController = __decorate([
    UseGuards(JwtAuthGuard),
    Controller(),
    __metadata("design:paramtypes", [CasesService])
], CasesController);
export { CasesController };
// createCaseSchema/updateCaseSchema реэкспортируются для переиспользования на фронте через contracts
export { createCaseSchema, updateCaseSchema };
//# sourceMappingURL=cases.controller.js.map