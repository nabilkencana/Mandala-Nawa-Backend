import { EventType, BookingStatus } from '@prisma/client';

export class BookingServiceResponse {
    id: number;
    service: {
        id: number;
        title: string;
        category: string;
    };
}

export class BookingResponse {
    id: number;
    brandName: string;
    contactName: string;
    email: string;
    phone?: string;
    eventType: EventType;
    eventDate?: Date;
    location?: string;
    description?: string;
    budget?: number;
    status: BookingStatus;
    services: BookingServiceResponse[];
    createdAt: Date;
    updatedAt: Date;
}

export class BookingStatsResponse {
    total: number;
    pending: number;
    contacted: number;
    quoted: number;
    confirmed: number;
    cancelled: number;
    revenue: number;
}

export class MonthlyStats {
    month: string;
    count: number;
    revenue: number;
}