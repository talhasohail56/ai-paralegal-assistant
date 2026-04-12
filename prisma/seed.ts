import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  const passwordHash = await bcrypt.hash('admin123', 12);
  const lawyerHash = await bcrypt.hash('lawyer123', 12);
  const userHash = await bcrypt.hash('user123', 12);

  // Create Admin
  const admin = await prisma.user.upsert({
    where: { email: 'admin@paralegal.com' },
    update: {},
    create: {
      email: 'admin@paralegal.com',
      password: passwordHash,
      name: 'System Admin',
      role: 'ADMIN',
      isVerified: true,
    },
  });
  console.log(`Admin created: ${admin.email} / admin123`);

  // Create Lawyer
  const lawyer = await prisma.user.upsert({
    where: { email: 'lawyer@paralegal.com' },
    update: {},
    create: {
      email: 'lawyer@paralegal.com',
      password: lawyerHash,
      name: 'Jane Lawyer',
      role: 'LAWYER',
      isVerified: true,
    },
  });
  console.log(`Lawyer created: ${lawyer.email} / lawyer123`);

  // Create Regular User
  const user = await prisma.user.upsert({
    where: { email: 'user@paralegal.com' },
    update: {},
    create: {
      email: 'user@paralegal.com',
      password: userHash,
      name: 'John User',
      role: 'USER',
      isVerified: true,
    },
  });
  console.log(`User created: ${user.email} / user123`);

  // Seed default compliance rules
  const rules = [
    { name: 'GDPR Data Processing', description: 'Requires explicit data processing agreements', category: 'Privacy', jurisdiction: 'EU', rulePattern: 'data process|GDPR|personal data|data controller', severity: 'HIGH' as const },
    { name: 'CCPA Consumer Rights', description: 'California consumer privacy requirements', category: 'Privacy', jurisdiction: 'US-CA', rulePattern: 'CCPA|consumer rights|opt.out|sell.*personal', severity: 'HIGH' as const },
    { name: 'Force Majeure', description: 'Force majeure clause requirement', category: 'Contract', jurisdiction: 'US', rulePattern: 'force majeure|act of god|beyond.*control', severity: 'MEDIUM' as const },
    { name: 'Non-Compete Duration', description: 'Non-compete clause should have reasonable duration', category: 'Employment', jurisdiction: 'US', rulePattern: 'non.compete|restrictive covenant|competition.*restrict', severity: 'MEDIUM' as const },
  ];

  for (const rule of rules) {
    await prisma.complianceRule.upsert({
      where: { id: rule.name.toLowerCase().replace(/\s+/g, '-') },
      update: {},
      create: {
        id: rule.name.toLowerCase().replace(/\s+/g, '-'),
        ...rule,
      },
    });
  }
  console.log(`${rules.length} compliance rules seeded.`);

  console.log('\nSeed complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
