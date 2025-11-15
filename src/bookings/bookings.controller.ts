import {
    Controller,
    Get,
    Post,
    Put,
    Param,
    Body,
    Query,
    ParseIntPipe,
    HttpCode,
    HttpStatus
} from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { BookingStatus } from '@prisma/client';

@Controller('bookings')
export class BookingsController {
    constructor(private readonly bookingsService: BookingsService) { }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() createBookingDto: CreateBookingDto) {
        return this.bookingsService.create(createBookingDto);
    }

    @Get()
    findAll(@Query('status') status?: BookingStatus) {
        return this.bookingsService.findAll(status);
    }

    @Get('stats')
    getStats() {
        return this.bookingsService.getStats();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.bookingsService.findOne(id);
    }

    @Put(':id/status')
    updateStatus(
        @Param('id', ParseIntPipe) id: number,
        @Body('status') status: BookingStatus
    ) {
        return this.bookingsService.updateStatus(id, status);
    }
}