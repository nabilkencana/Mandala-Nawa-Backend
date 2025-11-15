import {
    Controller,
    Get,
    Param,
    Query,
    ParseIntPipe,
    Post,
    Body
} from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { ProjectCategory } from '@prisma/client';
import { CreateProjectDto, ProjectQueryDto } from './dto/create-project.dto';

@Controller('projects')
export class ProjectsController {
    constructor(private readonly projectsService: ProjectsService) { }

    @Get()
    findAll(@Query() query: ProjectQueryDto) {
        // Convert featured string to boolean
        let featuredBool: boolean | undefined;
        if (query.featured !== undefined) {
            featuredBool = query.featured === 'true';
        }

        return this.projectsService.findAll({
            category: query.category,
            year: query.year,
            featured: featuredBool
        });
    }

    @Get('years')
    getYears() {
        return this.projectsService.getYears();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.projectsService.findOne(id);
    }

    @Post()
    create(@Body() createProjectDto: CreateProjectDto) {
        return this.projectsService.create(createProjectDto);
    }
}