import { ServiceCategory } from '@prisma/client';

export class ServiceFeatureResponse {
    id: number;
    name: string;
    serviceId: number;
}

export class ServiceResponse {
    id: number;
    title: string;
    description: string;
    icon?: string;
    category: ServiceCategory;
    priceFrom?: number;
    features: ServiceFeatureResponse[];
    isPopular: boolean;
    isPremium: boolean;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export class ServicesStatsResponse {
    total: number;
    completed: number;
    clients: number;
    talents: number;
    satisfaction: number;
}