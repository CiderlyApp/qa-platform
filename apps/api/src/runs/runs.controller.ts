import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';
import { RunsService, createRunSchema, updateItemSchema } from './runs.service.js';
import { JwtAuthGuard, type AuthUser } from '../common/auth/jwt-auth.guard.js';

const RUN_STATUSES = ['queued', 'starting', 'running', 'completed', 'failed', 'cancelled', 'timeout'] as const;

/**
 * Контроллер прогонов тестов.
 */
@UseGuards(JwtAuthGuard)
@Controller('runs')
export class RunsController {
  constructor(private readonly runs: RunsService) {}

  @Get()
  list(@Request() req: { user?: AuthUser }, @Query('projectId') projectId?: string) {
    return this.runs.list(req.user!.organizationId, projectId);
  }

  @Post('projects/:projectId/runs')
  create(
    @Request() req: { user?: AuthUser },
    @Param('projectId') projectId: string,
    @Body() body: unknown,
  ) {
    return this.runs.create(req.user!.organizationId, projectId, req.user!.userId, body);
  }

  @Get(':runId')
  get(@Request() req: { user?: AuthUser }, @Param('runId') runId: string) {
    return this.runs.get(req.user!.organizationId, runId);
  }

  @Post(':runId/status')
  status(
    @Request() req: { user?: AuthUser },
    @Param('runId') runId: string,
    @Body() body: { status?: string },
  ) {
    const next = RUN_STATUSES.find((s) => s === body?.status);
    if (!next) {
      throw { statusCode: 422, message: `Invalid status. Allowed: ${RUN_STATUSES.join(', ')}` };
    }
    return this.runs.changeStatus(req.user!.organizationId, runId, next);
  }

  @Post(':runId/cancel')
  cancel(@Request() req: { user?: AuthUser }, @Param('runId') runId: string) {
    return this.runs.cancel(req.user!.organizationId, runId);
  }

  @Patch('items/:itemId')
  updateItem(
    @Request() req: { user?: AuthUser },
    @Param('itemId') itemId: string,
    @Body() body: unknown,
  ) {
    return this.runs.updateItem(req.user!.organizationId, itemId, body);
  }
}

export { createRunSchema, updateItemSchema };
