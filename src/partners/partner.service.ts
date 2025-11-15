import { Injectable, Inject } from '@nestjs/common';
import { PrismaClient, PartnerCategory } from '@prisma/client';
import { CreatePartnerDto, UpdatePartnerDto, CreatePartnershipDto } from './dto/create-partner.dto';
import { PartnerResponse, PartnershipResponse } from './dto/partner-response.dto';

@Injectable()
export class PartnersService {
    constructor(
        @Inject(PrismaClient) private prisma: PrismaClient,
    ) { }

    async findAll(category?: PartnerCategory): Promise<PartnerResponse[]> {
        const where = category ? { category, isActive: true } : { isActive: true };

        const partners = await this.prisma.partner.findMany({
            where,
            orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
        });

        return partners.map(partner => this.formatPartnerResponse(partner));
    }

    async findOne(id: number): Promise<PartnerResponse> {
        const partner = await this.prisma.partner.findUnique({
            where: { id, isActive: true },
        });

        if (!partner) {
            throw new Error('Partner not found');
        }

        return this.formatPartnerResponse(partner);
    }

    async create(createPartnerDto: CreatePartnerDto): Promise<PartnerResponse> {
        const partner = await this.prisma.partner.create({
            data: createPartnerDto,
        });

        return this.formatPartnerResponse(partner);
    }

    async update(id: number, updatePartnerDto: UpdatePartnerDto): Promise<PartnerResponse> {
        const partner = await this.prisma.partner.update({
            where: { id },
            data: updatePartnerDto,
        });

        return this.formatPartnerResponse(partner);
    }

    async remove(id: number): Promise<PartnerResponse> {
        const partner = await this.prisma.partner.update({
            where: { id },
            data: { isActive: false },
        });

        return this.formatPartnerResponse(partner);
    }

    async createPartnership(createPartnershipDto: CreatePartnershipDto): Promise<PartnershipResponse> {
        // Di sini Anda bisa menambahkan logika untuk:
        // 1. Mengirim email notifikasi
        // 2. Menyimpan ke database jika diperlukan
        // 3. Integrasi dengan CRM

        // Untuk sekarang, kita return response success
        return {
            success: true,
            message: 'Partnership request has been submitted successfully. Our team will contact you soon.',
            data: createPartnershipDto
        };
    }

    async getPartnersByCategory(): Promise<{ [key: string]: PartnerResponse[] }> {
        const partners = await this.prisma.partner.findMany({
            where: { isActive: true },
            orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
        });

        const groupedPartners: { [key: string]: PartnerResponse[] } = {};

        partners.forEach(partner => {
            const category = partner.category;
            if (!groupedPartners[category]) {
                groupedPartners[category] = [];
            }
            groupedPartners[category].push(this.formatPartnerResponse(partner));
        });

        return groupedPartners;
    }

    private formatPartnerResponse(partner: any): PartnerResponse {
        return {
            id: partner.id,
            name: partner.name,
            logo: partner.logo,
            website: partner.website,
            category: partner.category,
            isActive: partner.isActive,
            order: partner.order,
            createdAt: partner.createdAt,
            updatedAt: partner.updatedAt
        };
    }
}