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
import { Body, Controller, Delete, Get, Param, Post, Request, UseGuards, } from '@nestjs/common';
import { PlansService } from './plans.service.js';
import { JwtAuthGuard } from '../common/auth/jwt-auth.guard.js';
/**
 * Контроллер тест-планов.
 */
let PlansController = class PlansController {
    plans;
    constructor(plans) {
        this.plans = plans;
    }
    list(req, projectId) {
        return this.plans.list(req.user.organizationId, projectId);
    }
    create(req, projectId, body) {
        return this.plans.create(req.user.organizationId, projectId, body);
    }
    get(req, planId) {
        return this.plans.get(req.user.organizationId, planId);
    }
    remove(req, planId) {
        return this.plans.remove(req.user.organizationId, planId);
    }
};
__decorate([
    Get('projects/:projectId/plans'),
    __param(0, Request()),
    __param(1, Param('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], PlansController.prototype, "list", null);
__decorate([
    Post('projects/:projectId/plans'),
    __param(0, Request()),
    __param(1, Param('projectId')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], PlansController.prototype, "create", null);
__decorate([
    Get('plans/:planId'),
    __param(0, Request()),
    __param(1, Param('planId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], PlansController.prototype, "get", null);
__decorate([
    Delete('plans/:planId'),
    __param(0, Request()),
    __param(1, Param('planId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], PlansController.prototype, "remove", null);
PlansController = __decorate([
    UseGuards(JwtAuthGuard),
    Controller(),
    __metadata("design:paramtypes", [PlansService])
], PlansController);
export { PlansController };
//# sourceMappingURL=plans.controller.js.map