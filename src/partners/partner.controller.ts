import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Param,
    Body,
    Query,
    ParseIntPipe,
    HttpCode,
    HttpStatus
} from '@nestjs/common';
import { PartnersService } from './partner.service';
import { PartnerCategory } from '@prisma/client';
import { CreatePartnerDto, UpdatePartnerDto, CreatePartnershipDto } from './dto/create-partner.dto';

@Controller('partners')
export class PartnersController {
    constructor(private readonly partnersService: PartnersService) { }

    @Get()
    findAll(@Query('category') category?: PartnerCategory) {
        return this.partnersService.findAll(category);
    }

    @Get('grouped')
    getPartnersByCategory() {
        return this.partnersService.getPartnersByCategory();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.partnersService.findOne(id);
    }

    @Post()
    create(@Body() createPartnerDto: CreatePartnerDto) {
        return this.partnersService.create(createPartnerDto);
    }

    @Put(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updatePartnerDto: UpdatePartnerDto
    ) {
        return this.partnersService.update(id, updatePartnerDto);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.partnersService.remove(id);
    }

    @Post('partnership')
    createPartnership(@Body() createPartnershipDto: CreatePartnershipDto) {
        return this.partnersService.createPartnership(createPartnershipDto);
    }
}