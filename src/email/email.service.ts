import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { Booking, Service } from '@prisma/client';
import { ConfigService } from '@nestjs/config';

interface BookingWithServices extends Booking {
    services: { service: Service }[];
}

@Injectable()
export class EmailService {
    constructor(
        private readonly mailerService: MailerService,
        private readonly configService: ConfigService,
    ) { }

    private getConfig(key: string, defaultValue: string): string {
        return this.configService.get<string>(key) || defaultValue;
    }

    async sendNewBookingNotification(booking: BookingWithServices) {
        const { services, ...bookingData } = booking;

        const companyEmail = this.getConfig('COMPANY_EMAIL', 'gavin.mgtr@gmail.com');
        const adminUrl = this.getConfig('ADMIN_URL', 'http://localhost:3000');

        try {
            await this.mailerService.sendMail({
                to: companyEmail,
                subject: `📥 New Booking Request: ${bookingData.brandName}`,
                template: 'new-booking',
                context: {
                    booking: bookingData,
                    services: services.map(s => s.service),
                    bookingDate: new Date(bookingData.createdAt).toLocaleDateString('id-ID'),
                    eventDate: bookingData.eventDate ? new Date(bookingData.eventDate).toLocaleDateString('id-ID') : 'Not specified',
                    budget: bookingData.budget ? `Rp ${bookingData.budget.toLocaleString('id-ID')}` : 'Not specified',
                    ADMIN_URL: adminUrl,
                },
            });

            console.log('📧 New booking notification sent to company');
        } catch (error) {
            console.error('Failed to send booking notification:', error);
            // Jangan throw error agar booking tetap tersimpan di database
        }
    }

    async sendBookingConfirmationToClient(booking: BookingWithServices) {
        const { services, ...bookingData } = booking;

        const companyPhone = this.getConfig('COMPANY_PHONE', '+62 856-4889-8807');
        const companyEmail = this.getConfig('COMPANY_EMAIL', 'gavin.mgtr@gmail.com');

        try {
            await this.mailerService.sendMail({
                to: bookingData.email,
                subject: `✅ Booking Request Received - Mandala Nawa Creative`,
                template: 'booking-confirmation',
                context: {
                    booking: bookingData,
                    services: services.map(s => s.service),
                    contactName: bookingData.contactName,
                    bookingDate: new Date(bookingData.createdAt).toLocaleDateString('id-ID'),
                    eventDate: bookingData.eventDate ? new Date(bookingData.eventDate).toLocaleDateString('id-ID') : 'Not specified',
                    budget: bookingData.budget ? `Rp ${bookingData.budget.toLocaleString('id-ID')}` : 'Not specified',
                    companyPhone,
                    companyEmail,
                },
            });

            console.log('📧 Booking confirmation sent to client:', bookingData.email);
        } catch (error) {
            console.error('Failed to send confirmation to client:', error);
        }
    }

    async sendStatusUpdateNotification(booking: BookingWithServices, oldStatus: string) {
        const companyPhone = this.getConfig('COMPANY_PHONE', '+62 856-4889-8807');

        try {
            await this.mailerService.sendMail({
                to: booking.email,
                subject: `🔄 Booking Status Updated - ${booking.brandName}`,
                template: 'status-update',
                context: {
                    booking,
                    oldStatus,
                    newStatus: booking.status,
                    brandName: booking.brandName,
                    updateDate: new Date().toLocaleDateString('id-ID'),
                    companyPhone,
                    statusColor: this.getStatusColor(booking.status),
                },
            });

            console.log('📧 Status update notification sent to:', booking.email);
        } catch (error) {
            console.error('Failed to send status update:', error);
        }
    }

    private getStatusColor(status: string): string {
        const colors: { [key: string]: string } = {
            'CONFIRMED': '#28a745',
            'QUOTED': '#17a2b8',
            'CONTACTED': '#007bff',
            'PENDING': '#ffc107',
            'CANCELLED': '#dc3545'
        };
        return colors[status] || '#6c757d';
    }
}