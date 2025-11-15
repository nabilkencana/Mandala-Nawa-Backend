import { PartnerCategory } from '@prisma/client';

export class PartnerResponse {
    id: number;
    name: string;
    logo: string;
    website?: string;
    category: PartnerCategory;
    isActive: boolean;
    order: number;
    createdAt: Date;
    updatedAt: Date;
}

export class PartnershipResponse {
    success: boolean;
    message: string;
    data: {
        name: string;
        businessField: string;
        email: string;
        phone?: string;
        message?: string;
    };
}