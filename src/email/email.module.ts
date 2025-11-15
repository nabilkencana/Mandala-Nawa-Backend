import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MailerModule } from '@nestjs-modules/mailer';
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter';
import { join } from 'path';
import { EmailService } from './email.service';

@Module({
    imports: [
        ConfigModule,
        MailerModule.forRootAsync({
            imports: [ConfigModule],
            useFactory: async (configService: ConfigService) => {
                const smtpHost = configService.get<string>('SMTP_HOST');
                const smtpUser = configService.get<string>('SMTP_USER');

                console.log('🔧 SMTP Configuration:');
                console.log('   Host:', smtpHost);
                console.log('   User:', smtpUser);

                return {
                    transport: {
                        host: smtpHost || 'smtp.gmail.com',
                        port: parseInt(configService.get<string>('SMTP_PORT') || '587'),
                        secure: false,
                        auth: {
                            user: smtpUser,
                            pass: configService.get<string>('SMTP_PASS'),
                        },
                    },
                    defaults: {
                        from: `"Mandala Nawa Creative" <${smtpUser}>`,
                    },
                    template: {
                        dir: join(process.cwd(), 'src', 'email', 'templates'),
                        adapter: new HandlebarsAdapter(),
                        options: {
                            strict: true,
                        },
                    },
                };
            },
            inject: [ConfigService],
        }),
    ],
    providers: [EmailService],
    exports: [EmailService],
})
export class EmailModule { }