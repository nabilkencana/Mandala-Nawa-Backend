import { IsString, IsEnum, IsOptional, IsNumber, IsArray, IsBoolean } from 'class-validator';
import { ServiceCategory } from '@prisma/client';

export class CreateServiceDto {
    @IsString()
    title: string;

    @IsString()
    description: string;

    @IsEnum(ServiceCategory)
    category: ServiceCategory;

    @IsOptional()
    @IsString()
    icon?: string;

    @IsOptional()
    @IsNumber()
    priceFrom?: number;

    @IsArray()
    @IsString({ each: true })
    features: string[];

    @IsOptional()
    @IsBoolean()
    isPopular?: boolean;

    @IsOptional()
    @IsBoolean()
    isPremium?: boolean;
}

export class UpdateServiceDto {
    @IsOptional()
    @IsString()
    title?: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsEnum(ServiceCategory)
    category?: ServiceCategory;

    @IsOptional()
    @IsString()
    icon?: string;

    @IsOptional()
    @IsNumber()
    priceFrom?: number;

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    features?: string[];

    @IsOptional()
    @IsBoolean()
    isPopular?: boolean;

    @IsOptional()
    @IsBoolean()
    isPremium?: boolean;

    @IsOptional()
    @IsBoolean()
    isActive?: boolean;
}