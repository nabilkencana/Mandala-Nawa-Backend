import { IsString, IsEnum, IsOptional, IsBoolean, IsNumber, IsUrl, IsEmail } from 'class-validator';
import { PartnerCategory } from '@prisma/client';

export class CreatePartnerDto {
    @IsString()
    name: string;

    @IsString()
    logo: string;

    @IsOptional()
    @IsUrl()
    website?: string;

    @IsEnum(PartnerCategory)
    category: PartnerCategory;

    @IsOptional()
    @IsBoolean()
    isActive?: boolean;

    @IsOptional()
    @IsNumber()
    order?: number;
}

export class UpdatePartnerDto {
    @IsOptional()
    @IsString()
    name?: string;

    @IsOptional()
    @IsString()
    logo?: string;

    @IsOptional()
    @IsUrl()
    website?: string;

    @IsOptional()
    @IsEnum(PartnerCategory)
    category?: PartnerCategory;

    @IsOptional()
    @IsBoolean()
    isActive?: boolean;

    @IsOptional()
    @IsNumber()
    order?: number;
}

export class CreatePartnershipDto {
    @IsString()
    name: string;

    @IsString()
    businessField: string;

    @IsString()
    @IsEmail()
    email: string;

    @IsOptional()
    @IsString()
    phone?: string;

    @IsOptional()
    @IsString()
    message?: string;
}