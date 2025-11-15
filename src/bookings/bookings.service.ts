import { Injectable, Inject, Logger } from '@nestjs/common';
import { PrismaClient, BookingStatus, EventType } from '@prisma/client';
import { CreateBookingDto } from './dto/create-booking.dto';
import { EmailService } from '../email/email.service';

@Injectable()
export class BookingsService {
    private readonly logger = new Logger(BookingsService.name);

    constructor(
        @Inject(PrismaClient) private prisma: PrismaClient,
        private readonly emailService: EmailService,
    ) { }

    async create(createBookingDto: CreateBookingDto) {
        this.logger.log('Creating booking with data:', JSON.stringify(createBookingDto));

        try {
            const { services, ...bookingData } = createBookingDto;

            // Validasi services exist
            const existingServices = await this.prisma.service.findMany({
                where: { id: { in: services } }
            });

            this.logger.log(`Found ${existingServices.length} services from ${services.length} requested`);

            if (existingServices.length !== services.length) {
                throw new Error('Some services not found');
            }

            const result = await this.prisma.booking.create({
                data: {
                    ...bookingData,
                    services: {
                        create: services.map(serviceId => ({
                            service: { connect: { id: serviceId } }
                        }))
                    }
                },
                include: {
                    services: {
                        include: {
                            service: {
                                select: {
                                    id: true,
                                    title: true,
                                    description: true,
                                    category: true
                                }
                            }
                        }
                    }
                }
            });

            this.logger.log('Booking created successfully:', result.id);

            // 🔥 KIRIM EMAIL OTOMATIS - dengan type casting
            try {
                const emailBooking = result as any; // Type casting untuk menghindari type error

                // Email ke perusahaan
                await this.emailService.sendNewBookingNotification(emailBooking);

                // Email konfirmasi ke client
                await this.emailService.sendBookingConfirmationToClient(emailBooking);

                this.logger.log('📧 Email notifications sent successfully');
            } catch (emailError) {
                this.logger.error('Failed to send email notifications:', emailError);
                // Jangan throw error agar booking tetap tersimpan
            }

            return result;

        } catch (error) {
            this.logger.error('Error creating booking:', error);
            throw error;
        }
    }

    async findAll(status?: BookingStatus) {
        this.logger.log('Finding all bookings with status:', status);

        try {
            const where = status ? { status } : {};

            const bookings = await this.prisma.booking.findMany({
                where,
                include: {
                    services: {
                        include: {
                            service: {
                                select: {
                                    id: true,
                                    title: true,
                                    category: true
                                }
                            }
                        }
                    }
                },
                orderBy: { createdAt: 'desc' }
            });

            this.logger.log(`Found ${bookings.length} bookings`);
            return bookings;

        } catch (error) {
            this.logger.error('Error finding bookings:', error);
            throw error;
        }
    }

    async updateStatus(id: number, status: BookingStatus) {
        this.logger.log(`Updating booking ${id} status to:`, status);

        try {
            // Get current booking status
            const currentBooking = await this.prisma.booking.findUnique({
                where: { id },
                select: { status: true }
            });

            const oldStatus = currentBooking?.status;

            const result = await this.prisma.booking.update({
                where: { id },
                data: { status },
                include: {
                    services: {
                        include: {
                            service: {
                                select: {
                                    id: true,
                                    title: true,
                                    category: true
                                }
                            }
                        }
                    }
                }
            });

            this.logger.log('Booking status updated successfully');

            // 🔥 KIRIM EMAIL STATUS UPDATE - dengan type casting
            if (oldStatus && oldStatus !== status) {
                try {
                    const emailBooking = result as any; // Type casting
                    await this.emailService.sendStatusUpdateNotification(emailBooking, oldStatus);
                    this.logger.log('📧 Status update email sent');
                } catch (emailError) {
                    this.logger.error('Failed to send status update email:', emailError);
                }
            }

            return result;

        } catch (error) {
            this.logger.error('Error updating booking status:', error);
            throw error;
        }
    }

    async getStats() {
        this.logger.log('Getting booking stats');

        try {
            const total = await this.prisma.booking.count();
            const pending = await this.prisma.booking.count({
                where: { status: BookingStatus.PENDING }
            });
            const contacted = await this.prisma.booking.count({
                where: { status: BookingStatus.CONTACTED }
            });
            const quoted = await this.prisma.booking.count({
                where: { status: BookingStatus.QUOTED }
            });
            const confirmed = await this.prisma.booking.count({
                where: { status: BookingStatus.CONFIRMED }
            });
            const cancelled = await this.prisma.booking.count({
                where: { status: BookingStatus.CANCELLED }
            });

            const stats = {
                total,
                pending,
                contacted,
                quoted,
                confirmed,
                cancelled
            };

            this.logger.log('Booking stats:', stats);
            return stats;

        } catch (error) {
            this.logger.error('Error getting booking stats:', error);
            throw error;
        }
    }

    async findOne(id: number) {
        this.logger.log('Finding booking with id:', id);

        try {
            const booking = await this.prisma.booking.findUnique({
                where: { id },
                include: {
                    services: {
                        include: {
                            service: {
                                select: {
                                    id: true,
                                    title: true,
                                    description: true,
                                    category: true
                                }
                            }
                        }
                    }
                }
            });

            this.logger.log('Booking found:', !!booking);
            return booking;

        } catch (error) {
            this.logger.error('Error finding booking:', error);
            throw error;
        }
    }
}