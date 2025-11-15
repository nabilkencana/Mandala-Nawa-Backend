import { Injectable, Inject } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class TeamsService {
    constructor(
        @Inject(PrismaClient) private prisma: PrismaClient,
    ) { }

    async findAll() {
        return this.prisma.team.findMany({
            where: { isActive: true },
            orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
        });
    }

    async findOne(id: number) {
        return this.prisma.team.findUnique({
            where: { id, isActive: true },
            include: {
                projects: {
                    include: {
                        project: {
                            include: { images: { where: { isPrimary: true } } }
                        }
                    }
                }
            }
        });
    }
}