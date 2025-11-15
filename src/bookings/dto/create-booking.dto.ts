import {
    IsString,
    IsEnum,
    IsOptional,
    IsEmail,
    IsNumber,
    IsArray,
    IsDateString
} from 'class-validator';
import { EventType, BookingStatus } from '@prisma/client';
import { Type } from 'class-transformer';

export class CreateBookingDto {
    @IsString()
    brandName: string;

    @IsString()
    contactName: string;

    @IsEmail()
    email: string;

    @IsOptional()
    @IsString()
    phone?: string;

    @IsEnum(EventType)
    eventType: EventType;

    @IsOptional()
    @IsDateString()
    eventDate?: Date;

    @IsOptional()
    @IsString()
    location?: string;

    @IsArray()
    @IsNumber({}, { each: true })
    services: number[];

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsNumber()
    budget?: number;
}

export class UpdateBookingStatusDto {
    @IsEnum(BookingStatus)
    status: BookingStatus;
}

export class BookingQueryDto {
    @IsOptional()
    @IsEnum(BookingStatus)
    status?: BookingStatus;

    @IsOptional()
    @IsString()
    month?: string;

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    year?: number;

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    limit?: number;
}