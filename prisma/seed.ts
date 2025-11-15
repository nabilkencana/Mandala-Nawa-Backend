import { PrismaClient, BookingStatus, EventType, Service, Team } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting comprehensive seeding...');

    try {
        // Delete all data in correct order to avoid foreign key constraints
        console.log('🧹 Cleaning existing data...');

        await prisma.bookingService.deleteMany();
        await prisma.booking.deleteMany();
        await prisma.projectTeam.deleteMany();
        await prisma.projectImage.deleteMany();
        await prisma.project.deleteMany();
        await prisma.serviceFeature.deleteMany();
        await prisma.service.deleteMany();
        await prisma.team.deleteMany();
        await prisma.partner.deleteMany();

        console.log('✅ All existing data cleared');

        // Create Services - 4 services sesuai frontend
        console.log('🛠️ Creating services...');

        const servicesData = [
            {
                title: 'Event Organizer',
                description: 'Menyelenggarakan event yang berkesan dan impactful dengan perencanaan yang detail dan eksekusi yang presisi.',
                category: 'EVENT_ORGANIZER' as const,
                priceFrom: 15000000,
                isPopular: true,
                features: [
                    'Brand Activation & Product Launch',
                    'Campus & Community Events',
                    'Exhibition & Showcase',
                    'Corporate Event & Private Gathering'
                ]
            },
            {
                title: 'Creative Agency',
                description: 'Membantu brand Anda tumbuh dengan solusi kreatif yang inovatif dan relevan dengan target audiens.',
                category: 'CREATIVE_AGENCY' as const,
                priceFrom: 10000000,
                features: [
                    'Branding & Identity Design',
                    'Digital Campaign & Social Media Management',
                    'Visual Production (Foto & Video)',
                    'Copywriting & Content Strategy'
                ]
            },
            {
                title: 'Talent & Artist Management',
                description: 'Mengelola dan mengembangkan talenta kreatif untuk kolaborasi project dan endorsement yang bermakna.',
                category: 'TALENT_MANAGEMENT' as const,
                priceFrom: 5000000,
                features: [
                    'Management & Endorsement',
                    'Kolaborasi Kreatif & Project Placement',
                    'Personal Branding & Media Production'
                ]
            },
            {
                title: 'Brand Strategy',
                description: 'Mengembangkan strategi brand yang kuat dan konsisten untuk membangun positioning yang jelas di pasar.',
                category: 'BRAND_STRATEGY' as const,
                priceFrom: 20000000,
                isPremium: true,
                features: [
                    'Market Research & Analysis',
                    'Brand Positioning & Architecture',
                    'Communication Strategy',
                    'Brand Audit & Development'
                ]
            }
        ];

        const services: Service[] = [];
        for (const serviceData of servicesData) {
            const { features, ...service } = serviceData;
            const createdService = await prisma.service.create({
                data: {
                    ...service,
                    features: {
                        create: features.map(name => ({ name }))
                    }
                }
            });
            services.push(createdService);
            console.log(`✅ Created service: ${createdService.title}`);
        }

        // Create Team Members
        console.log('👥 Creating team members...');

        const teamsData = [
            {
                name: 'Ahmad Rizki',
                position: 'Creative Director',
                bio: 'Berpengalaman lebih dari 10 tahun di industri kreatif dengan spesialisasi dalam brand strategy dan creative direction.',
                quote: 'Kreativitas adalah ruang tanpa batas',
                email: 'ahmad@mandalanawa.com',
                linkedin: 'https://linkedin.com/in/ahmadrizki',
                order: 1,
            },
            {
                name: 'Sari Dewi',
                position: 'Event Producer',
                bio: 'Spesialis dalam produksi event besar dan corporate dengan perhatian terhadap detail yang exceptional.',
                quote: 'Setiap detail membuat perbedaan',
                email: 'sari@mandalanawa.com',
                linkedin: 'https://linkedin.com/in/saridewi',
                order: 2,
            },
            {
                name: 'Budi Santoso',
                position: 'Talent Manager',
                bio: 'Expert dalam mengembangkan karir talent dan membangun partnership yang sustainable.',
                quote: 'Setiap talent punya cerita unik',
                email: 'budi@mandalanawa.com',
                linkedin: 'https://linkedin.com/in/budisantoso',
                order: 3,
            }
        ];

        const teams: Team[] = [];
        for (const teamData of teamsData) {
            const createdTeam = await prisma.team.create({ data: teamData });
            teams.push(createdTeam);
            console.log(`✅ Created team: ${createdTeam.name}`);
        }

        // Create Projects
        console.log('🚀 Creating projects...');

        const projectsData = [
            {
                title: 'Tech Innovation Summit 2024',
                description: 'Konferensi teknologi tahunan dengan 1000+ peserta dari berbagai industri.',
                category: 'EVENT' as const,
                client: 'TechCorp Indonesia',
                role: 'Full Event Production',
                year: 2024,
                isFeatured: true,
                insights: 'Menggunakan teknologi AR untuk meningkatkan engagement peserta sebesar 40%',
                serviceId: services[0].id, // Event Organizer
                images: [
                    {
                        url: '/uploads/projects/techcorp-summit-1.jpg',
                        altText: 'Main stage Tech Innovation Summit',
                        isPrimary: true,
                    },
                    {
                        url: '/uploads/projects/techcorp-summit-2.jpg',
                        altText: 'Networking session peserta',
                        isPrimary: false,
                    }
                ],
                teamMembers: [
                    { role: 'Project Lead', teamId: teams[0].id },
                    { role: 'Event Producer', teamId: teams[1].id },
                ]
            },
            {
                title: 'Local Pride Brand Launch',
                description: 'Peluncuran brand fashion lokal dengan kampanye digital yang komprehensif.',
                category: 'CREATIVE' as const,
                client: 'Local Pride Co.',
                role: 'Creative Strategy & Production',
                year: 2024,
                isFeatured: true,
                insights: 'Pendekatan storytelling meningkatkan brand awareness sebesar 65% dalam 3 bulan',
                serviceId: services[1].id, // Creative Agency
                images: [
                    {
                        url: '/uploads/projects/localpride-launch-1.jpg',
                        altText: 'New brand visual identity',
                        isPrimary: true,
                    }
                ],
                teamMembers: [
                    { role: 'Creative Director', teamId: teams[0].id },
                ]
            },
            {
                title: 'Annual Music Festival 2024',
                description: 'Festival musik tahunan dengan 50+ talent lokal dan internasional.',
                category: 'TALENT' as const,
                client: 'Music Fest Indonesia',
                role: 'Talent Management & Production',
                year: 2024,
                isFeatured: false,
                insights: 'Kolaborasi talent lokal dan internasional menarik 10,000+ pengunjung',
                serviceId: services[2].id, // Talent Management
                images: [
                    {
                        url: '/uploads/projects/music-festival-1.jpg',
                        altText: 'Main stage performance',
                        isPrimary: true,
                    }
                ],
                teamMembers: [
                    { role: 'Talent Manager', teamId: teams[2].id },
                    { role: 'Event Coordinator', teamId: teams[1].id },
                ]
            }
        ];

        for (const projectData of projectsData) {
            const { images, teamMembers, ...project } = projectData;
            await prisma.project.create({
                data: {
                    ...project,
                    images: {
                        create: images
                    },
                    teamMembers: {
                        create: teamMembers
                    }
                }
            });
            console.log(`✅ Created project: ${project.title}`);
        }

        // Create Partners
        console.log('🤝 Creating partners...');

        const partnersData = [
            {
                name: 'TechCorp Indonesia',
                logo: '/uploads/partners/techcorp.png',
                website: 'https://techcorp.co.id',
                category: 'CORPORATE' as const,
                order: 1,
            },
            {
                name: 'Local Pride Co.',
                logo: '/uploads/partners/localpride.png',
                website: 'https://localpride.co',
                category: 'CREATIVE' as const,
                order: 2,
            },
            {
                name: 'Media Network Group',
                logo: '/uploads/partners/mediang.png',
                website: 'https://mediang.com',
                category: 'MEDIA' as const,
                order: 3,
            },
            {
                name: 'Talent Hub Agency',
                logo: '/uploads/partners/talenthub.png',
                website: 'https://talenthub.com',
                category: 'TALENT' as const,
                order: 4,
            }
        ];

        for (const partnerData of partnersData) {
            await prisma.partner.create({ data: partnerData });
            console.log(`✅ Created partner: ${partnerData.name}`);
        }

        // Create Sample Bookings
        console.log('📅 Creating sample bookings...');

        const bookingsData = [
            {
                brandName: 'TechCorp Indonesia',
                contactName: 'Budi Santoso',
                email: 'budi@techcorp.co.id',
                phone: '+628123456789',
                eventType: EventType.CORPORATE,
                eventDate: new Date('2024-12-15'),
                location: 'Jakarta Convention Center',
                description: 'Annual company gathering untuk 500 employees dengan tema teknologi futuristik',
                budget: 75000000,
                status: BookingStatus.PENDING,
                serviceIds: [services[0].id, services[1].id] // Event + Creative
            },
            {
                brandName: 'Local Pride Fashion',
                contactName: 'Sari Dewi',
                email: 'sari@localpride.com',
                phone: '+628987654321',
                eventType: EventType.EXHIBITION,
                eventDate: new Date('2024-11-20'),
                location: 'Grand Indonesia Mall',
                description: 'Product launch untuk koleksi musim dingin dengan fashion show',
                budget: 50000000,
                status: BookingStatus.CONTACTED,
                serviceIds: [services[1].id] // Creative only
            },
            {
                brandName: 'StartupXYZ',
                contactName: 'Andi Wijaya',
                email: 'andi@startupxyz.com',
                phone: '+62855556666',
                eventType: EventType.FESTIVAL,
                eventDate: new Date('2024-10-10'),
                location: 'BSD City',
                description: 'Tech festival untuk startup community dengan workshop dan networking',
                budget: 30000000,
                status: BookingStatus.QUOTED,
                serviceIds: [services[0].id, services[2].id] // Event + Talent
            },
            {
                brandName: 'Global Brand Inc.',
                contactName: 'Michael Chen',
                email: 'michael@globalbrand.com',
                phone: '+62877778888',
                eventType: EventType.OTHER,
                eventDate: new Date('2024-09-01'),
                location: 'Bali',
                description: 'Comprehensive rebranding strategy untuk market Indonesia',
                budget: 100000000,
                status: BookingStatus.CONFIRMED,
                serviceIds: [services[3].id] // Brand Strategy
            }
        ];

        for (const bookingData of bookingsData) {
            const { serviceIds, ...booking } = bookingData;
            await prisma.booking.create({
                data: {
                    ...booking,
                    services: {
                        create: serviceIds.map(serviceId => ({
                            service: { connect: { id: serviceId } }
                        }))
                    }
                }
            });
            console.log(`✅ Created booking: ${booking.brandName}`);
        }

        // Final summary
        const finalCounts = {
            services: await prisma.service.count(),
            bookings: await prisma.booking.count(),
            teams: await prisma.team.count(),
            projects: await prisma.project.count(),
            partners: await prisma.partner.count()
        };

        console.log('\n🎉 SEEDING COMPLETED SUCCESSFULLY!');
        console.log('📊 FINAL COUNTS:');
        console.log(`   Services: ${finalCounts.services}`);
        console.log(`   Bookings: ${finalCounts.bookings}`);
        console.log(`   Teams: ${finalCounts.teams}`);
        console.log(`   Projects: ${finalCounts.projects}`);
        console.log(`   Partners: ${finalCounts.partners}`);

    } catch (error) {
        console.error('❌ Seeding failed:', error);
        throw error;
    }
}

main()
    .catch((e) => {
        console.error('Fatal seeding error:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });