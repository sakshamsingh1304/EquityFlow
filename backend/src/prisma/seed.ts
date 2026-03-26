import { PrismaClient } from '../generated/prisma/index.ts';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  // Create user
  const passwordHash = await bcrypt.hash('password123', 10);
  
  const user = await prisma.user.upsert({
    where: { email: 'saksham.kushwaha@equityflow.ai' },
    update: {},
    create: {
      email: 'saksham.kushwaha@equityflow.ai',
      name: 'Saksham Kushwaha',
      primaryEmail: 'saksham.kushwaha@equityflow.ai',
      backupEmail: 'saksham.kushwaha@gmail.com',
      supportPin: '508316',
      identities: {
        create: {
          provider: 'EmailPassword',
          providerId: 'saksham.kushwaha@equityflow.ai',
          metadata: {
            passwordHash,
            designation: 'Software Developer II',
            companyName: 'equityflow.ai',
          }
        }
      }
    },
  });

  console.log('User created:', user.email);

  // Create grants
  const grants = [
    {
      grantId: 'EF-2026-001',
      type: 'NSO',
      issueDate: new Date('2026-01-10'),
      status: 'Vesting',
      originalQuantity: 10000,
      exercised: 0,
      remaining: 10000,
      pricePerShare: 1.5,
      vestingStart: new Date('2026-01-10'),
      userId: user.id
    },
    {
      grantId: 'EF-2025-042',
      type: 'NSO',
      issueDate: new Date('2025-06-15'),
      status: 'Vesting',
      originalQuantity: 5000,
      exercised: 0,
      remaining: 5000,
      pricePerShare: 0.85,
      vestingStart: new Date('2025-06-15'),
      userId: user.id
    }
  ];

  for (const grantData of grants) {
    await prisma.grant.upsert({
      where: {
        // We don't have a unique constraint on grantId in the schema, 
        // but for seeding we can just find if it exists
        id: (await prisma.grant.findFirst({ where: { grantId: grantData.grantId, userId: user.id } }))?.id || '00000000-0000-0000-0000-000000000000'
      },
      update: {},
      create: grantData,
    });
  }

  console.log('Grants created');
  console.log('Seed completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
