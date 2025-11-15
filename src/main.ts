import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { PrismaClient } from '@prisma/client';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Test database connection
  const prisma = new PrismaClient();
  try {
    await prisma.$connect();
    console.log('✅ Database connected successfully');

    // Test query
    const serviceCount = await prisma.service.count();
    console.log(`✅ Services in database: ${serviceCount}`);
  } catch (error) {
    console.error('❌ Database connection failed:', error);
  } finally {
    await prisma.$disconnect();
  }

  app.enableCors();
  await app.listen(3000);
  console.log('🚀 Server running on http://localhost:3000');
}
bootstrap();