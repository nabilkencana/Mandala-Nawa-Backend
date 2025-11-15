import { Injectable, Inject, BadRequestException } from '@nestjs/common';
import { PrismaClient, ProjectCategory } from '@prisma/client';
import { CreateProjectDto } from './dto/create-project.dto';

@Injectable()
export class ProjectsService {
    constructor(
        @Inject(PrismaClient) private prisma: PrismaClient,
    ) { }

    async findAll(filters: {
        category?: ProjectCategory;
        year?: number;
        featured?: boolean
    }) {
        const where: any = { isActive: true };

        if (filters.category) where.category = filters.category;

        if (filters.year) {
            const year = Number(filters.year);
            if (isNaN(year)) {
                throw new BadRequestException('Year must be a valid number');
            }
            where.year = year;
        }

        if (filters.featured !== undefined) {
            where.isFeatured = filters.featured;
        }

        return this.prisma.project.findMany({
            where,
            include: {
                images: true,
                service: true,
                teamMembers: { include: { team: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: number) {
        const project = await this.prisma.project.findUnique({
            where: { id, isActive: true },
            include: {
                images: true,
                service: true,
                teamMembers: { include: { team: true } },
            },
        });

        if (!project) {
            throw new BadRequestException('Project not found');
        }

        return project;
    }

    async create(createProjectDto: CreateProjectDto) {
        const { images, teamMembers, ...projectData } = createProjectDto;

        // Validate service exists if serviceId provided
        if (projectData.serviceId) {
            const service = await this.prisma.service.findUnique({
                where: { id: projectData.serviceId, isActive: true }
            });
            if (!service) {
                throw new BadRequestException('Service not found');
            }
        }

        return this.prisma.project.create({
            data: {
                ...projectData,
                images: images ? { create: images } : undefined,
                teamMembers: teamMembers ? {
                    create: teamMembers.map((tm: any) => ({
                        role: tm.role,
                        teamId: tm.teamId
                    }))
                } : undefined,
            },
            include: {
                images: true,
                teamMembers: { include: { team: true } },
            },
        });
    }

    async getYears() {
        const years = await this.prisma.project.findMany({
            where: { isActive: true },
            select: { year: true },
            distinct: ['year'],
            orderBy: { year: 'desc' },
        });

        return years.map(y => y.year);
    }
}