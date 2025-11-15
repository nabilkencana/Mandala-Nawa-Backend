import { IsString, IsEnum, IsOptional, IsNumber, IsArray, IsBoolean, IsDateString } from 'class-validator';
import { ProjectCategory } from '@prisma/client';

export class CreateProjectDto {
    @IsString()
    title: string;

    @IsString()
    description: string;

    @IsEnum(ProjectCategory)
    category: ProjectCategory;

    @IsString()
    client: string;

    @IsString()
    role: string;

    @IsNumber()
    year: number;

    @IsOptional()
    @IsString()
    insights?: string;

    @IsOptional()
    @IsBoolean()
    isFeatured?: boolean;

    @IsOptional()
    @IsNumber()
    serviceId?: number;

    @IsOptional()
    @IsArray()
    images?: Array<{
        url: string;
        altText?: string;
        isPrimary?: boolean;
    }>;

    @IsOptional()
    @IsArray()
    teamMembers?: Array<{
        teamId: number;
        role: string;
    }>;
}

export class ProjectQueryDto {
    @IsOptional()
    @IsEnum(ProjectCategory)
    category?: ProjectCategory;

    @IsOptional()
    @IsNumber()
    year?: number;

    @IsOptional()
    @IsString()
    featured?: string;
}