import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';
import { ProjectsService, createProjectSchema, updateProjectSchema } from './projects.service.js';
import { JwtAuthGuard, type AuthUser } from '../common/auth/jwt-auth.guard.js';

/**
 * Контроллер проектов.
 */
@UseGuards(JwtAuthGuard)
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projects: ProjectsService) {}

  @Get()
  list(@Request() req: { user?: AuthUser }) {
    return this.projects.list(req.user!.organizationId);
  }

  @Post()
  create(@Request() req: { user?: AuthUser }, @Body() body: unknown) {
    const dto = createProjectSchema.parse(body);
    return this.projects.create(req.user!.organizationId, dto);
  }

  @Get(':id')
  get(@Request() req: { user?: AuthUser }, @Param('id') id: string) {
    return this.projects.get(req.user!.organizationId, id);
  }

  @Patch(':id')
  update(
    @Request() req: { user?: AuthUser },
    @Param('id') id: string,
    @Body() body: unknown,
  ) {
    const dto = updateProjectSchema.parse(body);
    return this.projects.update(req.user!.organizationId, id, dto);
  }

  @Delete(':id')
  remove(@Request() req: { user?: AuthUser }, @Param('id') id: string) {
    return this.projects.remove(req.user!.organizationId, id);
  }
}
