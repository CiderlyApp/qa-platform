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
import { CasesService, createCaseSchema, updateCaseSchema } from './cases.service.js';
import { JwtAuthGuard, type AuthUser } from '../common/auth/jwt-auth.guard.js';

/**
 * Контроллер тест-кейсов.
 */
@UseGuards(JwtAuthGuard)
@Controller()
export class CasesController {
  constructor(private readonly cases: CasesService) {}

  @Get('projects/:projectId/cases')
  async list(
    @Request() req: { user?: AuthUser },
    @Param('projectId') projectId: string,
    @Query('search') search?: string,
    @Query('status') status?: string,
    @Query('priority') priority?: string,
    @Query('take') take?: string,
    @Query('skip') skip?: string,
  ) {
    return this.cases.list(req.user!.organizationId, projectId, {
      search,
      status,
      priority,
      take: take ? Number(take) : undefined,
      skip: skip ? Number(skip) : undefined,
    });
  }

  @Post('projects/:projectId/cases')
  create(
    @Request() req: { user?: AuthUser },
    @Param('projectId') projectId: string,
    @Body() body: unknown,
  ) {
    return this.cases.create(req.user!.organizationId, projectId, body);
  }

  @Get('cases/:caseId')
  get(@Request() req: { user?: AuthUser }, @Param('caseId') caseId: string) {
    return this.cases.get(req.user!.organizationId, caseId);
  }

  @Patch('cases/:caseId')
  update(
    @Request() req: { user?: AuthUser },
    @Param('caseId') caseId: string,
    @Body() body: unknown,
  ) {
    return this.cases.update(req.user!.organizationId, caseId, body);
  }

  @Post('cases/:caseId/archive')
  archive(@Request() req: { user?: AuthUser }, @Param('caseId') caseId: string) {
    return this.cases.archive(req.user!.organizationId, caseId);
  }
}

// createCaseSchema/updateCaseSchema реэкспортируются для переиспользования на фронте через contracts
export { createCaseSchema, updateCaseSchema };
