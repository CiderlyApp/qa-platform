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
import { RunsService, createRunSchema, updateItemSchema } from './runs.service.js';
import { JwtAuthGuard } from '../common/auth/jwt-auth.guard.js';
const RUN_STATUSES = ['queued', 'starting', 'running', 'completed', 'failed', 'cancelled', 'timeout'];
/**
 * Контроллер прогонов тестов.
 */
let RunsController = class RunsController {
    runs;
    constructor(runs) {
        this.runs = runs;
    }
    list(req, projectId) {
        return this.runs.list(req.user.organizationId, projectId);
    }
    create(req, projectId, body) {
        return this.runs.create(req.user.organizationId, projectId, req.user.userId, body);
    }
    get(req, runId) {
        return this.runs.get(req.user.organizationId, runId);
    }
    status(req, runId, body) {
        const next = RUN_STATUSES.find((s) => s === body?.status);
        if (!next) {
            throw { statusCode: 422, message: `Invalid status. Allowed: ${RUN_STATUSES.join(', ')}` };
        }
        return this.runs.changeStatus(req.user.organizationId, runId, next);
    }
    cancel(req, runId) {
        return this.runs.cancel(req.user.organizationId, runId);
    }
    updateItem(req, itemId, body) {
        return this.runs.updateItem(req.user.organizationId, itemId, body);
    }
};
__decorate([
    Get(),
    __param(0, Request()),
    __param(1, Query('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], RunsController.prototype, "list", null);
__decorate([
    Post('projects/:projectId/runs'),
    __param(0, Request()),
    __param(1, Param('projectId')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], RunsController.prototype, "create", null);
__decorate([
    Get(':runId'),
    __param(0, Request()),
    __param(1, Param('runId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], RunsController.prototype, "get", null);
__decorate([
    Post(':runId/status'),
    __param(0, Request()),
    __param(1, Param('runId')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], RunsController.prototype, "status", null);
__decorate([
    Post(':runId/cancel'),
    __param(0, Request()),
    __param(1, Param('runId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], RunsController.prototype, "cancel", null);
__decorate([
    Patch('items/:itemId'),
    __param(0, Request()),
    __param(1, Param('itemId')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], RunsController.prototype, "updateItem", null);
RunsController = __decorate([
    UseGuards(JwtAuthGuard),
    Controller('runs'),
    __metadata("design:paramtypes", [RunsService])
], RunsController);
export { RunsController };
export { createRunSchema, updateItemSchema };
//# sourceMappingURL=runs.controller.js.map