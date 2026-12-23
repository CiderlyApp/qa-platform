import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { PlansService } from './plans.service.js';
import { JwtAuthGuard, type AuthUser } from '../common/auth/jwt-auth.guard.js';

/**
 * Контроллер тест-планов.
 */
@UseGuards(JwtAuthGuard)
@Controller()
export class PlansController {
  constructor(private readonly plans: PlansService) {}

  @Get('projects/:projectId/plans')
  list(@Request() req: { user?: AuthUser }, @Param('projectId') projectId: string) {
    return this.plans.list(req.user!.organizationId, projectId);
  }

  @Post('projects/:projectId/plans')
  create(
    @Request() req: { user?: AuthUser },
    @Param('projectId') projectId: string,
    @Body() body: unknown,
  ) {
    return this.plans.create(req.user!.organizationId, projectId, body);
  }

  @Get('plans/:planId')
  get(@Request() req: { user?: AuthUser }, @Param('planId') planId: string) {
    return this.plans.get(req.user!.organizationId, planId);
  }

  @Delete('plans/:planId')
  remove(@Request() req: { user?: AuthUser }, @Param('planId') planId: string) {
    return this.plans.remove(req.user!.organizationId, planId);
  }
}
