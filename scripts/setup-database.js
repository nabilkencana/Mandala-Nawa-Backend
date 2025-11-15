const { execSync } = require('child_process');
const { PrismaClient } = require('@prisma/client');

async function setupDatabase() {
    console.log('🚀 Starting database setup...');

    try {
        // 1. Generate Prisma client
        console.log('📦 Generating Prisma client...');
        execSync('npx prisma generate', { stdio: 'inherit' });

        // 2. Push schema to database
        console.log('🗃️ Pushing schema to database...');
        execSync('npx prisma db push --force-reset', { stdio: 'inherit' });

        // 3. Seed database
        console.log('🌱 Seeding database...');
        execSync('npx tsx prisma/seed.ts', { stdio: 'inherit' });

        // 4. Verify data
        console.log('✅ Verifying data...');
        const prisma = new PrismaClient();

        await prisma.$connect();
        const services = await prisma.service.findMany();
        const bookings = await prisma.booking.findMany();

        console.log(`📊 Verification result:`);
        console.log(`   Services: ${services.length} records`);
        console.log(`   Bookings: ${bookings.length} records`);
        console.log(`   Teams: ${await prisma.team.count()} records`);
        console.log(`   Projects: ${await prisma.project.count()} records`);

        await prisma.$disconnect();

        console.log('🎉 Database setup completed successfully!');

    } catch (error) {
        console.error('❌ Setup failed:', error);
        process.exit(1);
    }
}

// Jalankan setup
setupDatabase();