import { Injectable, Inject } from '@nestjs/common';
import { PrismaClient, ServiceCategory } from '@prisma/client';
import { CreateServiceDto, UpdateServiceDto } from './dto/create-service.dto';
import { ServiceResponse, ServicesStatsResponse } from './dto/service.response.dto';

@Injectable()
export class ServicesService {
  constructor(
    @Inject(PrismaClient) private prisma: PrismaClient,
  ) { }

  async findAll(category?: ServiceCategory): Promise<ServiceResponse[]> {
    const where = category ? { category, isActive: true } : { isActive: true };

    const services = await this.prisma.service.findMany({
      where,
      include: {
        features: true,
        projects: {
          where: { isActive: true },
          take: 3,
          include: { images: { where: { isPrimary: true } } },
        },
      },
      orderBy: [
        { isPopular: 'desc' },
        { isPremium: 'desc' },
        { createdAt: 'desc' }
      ],
    });

    return services.map(service => this.formatServiceResponse(service));
  }

  async findOne(id: number): Promise<ServiceResponse> {
    const service = await this.prisma.service.findUnique({
      where: { id, isActive: true },
      include: {
        features: true,
        projects: {
          where: { isActive: true },
          include: {
            images: true,
            teamMembers: { include: { team: true } },
          },
        },
      },
    });

    if (!service) {
      throw new Error('Service not found');
    }

    return this.formatServiceResponse(service);
  }

  async create(createServiceDto: CreateServiceDto): Promise<ServiceResponse> {
    const { features, ...serviceData } = createServiceDto;

    const service = await this.prisma.service.create({
      data: {
        ...serviceData,
        features: {
          create: features.map(featureName => ({ name: featureName }))
        }
      },
      include: {
        features: true
      }
    });

    return this.formatServiceResponse(service);
  }

  async update(id: number, updateServiceDto: UpdateServiceDto): Promise<ServiceResponse> {
    const { features, ...serviceData } = updateServiceDto;

    // Jika ada update features, hapus yang lama dan buat yang baru
    if (features) {
      await this.prisma.serviceFeature.deleteMany({
        where: { serviceId: id }
      });
    }

    const service = await this.prisma.service.update({
      where: { id },
      data: {
        ...serviceData,
        ...(features && {
          features: {
            create: features.map((featureName: string) => ({ name: featureName }))
          }
        })
      },
      include: {
        features: true
      }
    });

    return this.formatServiceResponse(service);
  }

  async remove(id: number): Promise<ServiceResponse> {
    const service = await this.prisma.service.update({
      where: { id },
      data: { isActive: false },
      include: {
        features: true
      }
    });

    return this.formatServiceResponse(service);
  }

  async getServicesStats(): Promise<ServicesStatsResponse> {
    const [
      totalProjects,
      completedProjects,
      totalClients,
      totalTalents
    ] = await Promise.all([
      this.prisma.project.count({
        where: { isActive: true }
      }),
      this.prisma.project.count({
        where: {
          isActive: true,
          year: { lt: new Date().getFullYear() }
        }
      }),
      this.prisma.project.groupBy({
        by: ['client'],
        where: { isActive: true },
        _count: { client: true }
      }).then(results => results.length),
      this.prisma.team.count({
        where: { isActive: true }
      })
    ]);

    const satisfaction = 4.9;

    return {
      total: totalProjects,
      completed: completedProjects,
      clients: totalClients,
      talents: totalTalents,
      satisfaction
    };
  }

  async getPopularServices(): Promise<ServiceResponse[]> {
    const services = await this.prisma.service.findMany({
      where: {
        isActive: true,
        isPopular: true
      },
      include: {
        features: true
      },
      orderBy: { createdAt: 'desc' },
      take: 4
    });

    return services.map(service => this.formatServiceResponse(service));
  }

  private formatServiceResponse(service: any): ServiceResponse {
    return {
      id: service.id,
      title: service.title,
      description: service.description,
      icon: service.icon,
      category: service.category,
      priceFrom: service.priceFrom,
      features: service.features,
      isPopular: service.isPopular,
      isPremium: service.isPremium,
      isActive: service.isActive,
      createdAt: service.createdAt,
      updatedAt: service.updatedAt
    };
  }
}