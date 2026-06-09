// src/seed.js
require('dotenv').config();

const { PrismaClient } = require('@prisma/client');
const bcrypt           = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱  Seeding database...');

  // ── Demo user ────────────────────────────────────────────────────────────
  const existing = await prisma.user.findUnique({
    where: { email: 'demo@fintrack.pro' },
  });

  if (existing) {
    console.log('ℹ️   Demo user already exists — skipping user creation.');
  } else {
    const hashed = await bcrypt.hash('Demo@1234', 10);

    const user = await prisma.user.create({
      data: {
        email:    'demo@fintrack.pro',
        fullName: 'Demo User',
        password: hashed,
        currency: 'USD',
      },
    });

    console.log(`✅  Created user: ${user.email} (id: ${user.id})`);

    // ── Default categories ─────────────────────────────────────────────────
    const categories = [
      // Income categories
      { name: 'Salary',      icon: 'work',          type: 'income',  tag: 'Regular',   color: '#16A34A', bgColor: '#DCFCE7' },
      { name: 'Freelance',   icon: 'laptop',         type: 'income',  tag: 'Variable',  color: '#2563EB', bgColor: '#EBF3FF' },
      { name: 'Investment',  icon: 'trending_up',    type: 'income',  tag: 'Passive',   color: '#7C3AED', bgColor: '#EDE9FE' },
      // Expense categories
      { name: 'Food',        icon: 'restaurant',     type: 'expense', tag: 'Essential', color: '#DC2626', bgColor: '#FEE2E2' },
      { name: 'Transport',   icon: 'directions_car', type: 'expense', tag: 'Essential', color: '#D97706', bgColor: '#FEF3C7' },
      { name: 'Housing',     icon: 'home',           type: 'expense', tag: 'Essential', color: '#0D9488', bgColor: '#CCFBF1' },
      { name: 'Health',      icon: 'favorite',       type: 'expense', tag: 'Essential', color: '#DB2777', bgColor: '#FCE7F3' },
      { name: 'Shopping',    icon: 'shopping_bag',   type: 'expense', tag: 'Lifestyle', color: '#9333EA', bgColor: '#F3E8FF' },
      { name: 'Education',   icon: 'school',         type: 'expense', tag: 'Lifestyle', color: '#1D4ED8', bgColor: '#DBEAFE' },
      { name: 'Savings',     icon: 'savings',        type: 'expense', tag: 'Essential', color: '#15803D', bgColor: '#DCFCE7' },
    ];

    for (const cat of categories) {
      await prisma.category.create({ data: { ...cat, userId: user.id } });
    }
    console.log(`✅  Created ${categories.length} default categories`);

    // ── Sample transactions (current month) ───────────────────────────────
    const now      = new Date();
    const year     = now.getFullYear();
    const month    = now.getMonth(); // 0-indexed

    const salaryCategory  = await prisma.category.findFirst({ where: { userId: user.id, name: 'Salary'    } });
    const foodCategory    = await prisma.category.findFirst({ where: { userId: user.id, name: 'Food'      } });
    const transportCat    = await prisma.category.findFirst({ where: { userId: user.id, name: 'Transport' } });
    const shoppingCat     = await prisma.category.findFirst({ where: { userId: user.id, name: 'Shopping'  } });

    await prisma.income.createMany({
      data: [
        { userId: user.id, categoryId: salaryCategory.id, description: 'Monthly salary',     amount: 3500, date: new Date(year, month, 1) },
        { userId: user.id, categoryId: null,              description: 'Bonus payment',       amount:  500, date: new Date(year, month, 5) },
      ],
    });

    await prisma.expense.createMany({
      data: [
        { userId: user.id, categoryId: foodCategory.id,   description: 'Weekly groceries',   amount:  120, date: new Date(year, month, 3)  },
        { userId: user.id, categoryId: foodCategory.id,   description: 'Restaurant dinner',  amount:   45, date: new Date(year, month, 8)  },
        { userId: user.id, categoryId: transportCat.id,   description: 'Monthly bus pass',   amount:   60, date: new Date(year, month, 2)  },
        { userId: user.id, categoryId: shoppingCat.id,    description: 'New headphones',     amount:   89, date: new Date(year, month, 10) },
      ],
    });

    console.log('✅  Created sample income & expense records');

    // ── Sample goal ────────────────────────────────────────────────────────
    await prisma.goal.create({
      data: {
        userId:       user.id,
        name:         'Emergency Fund',
        description:  '3 months of living expenses',
        targetAmount: 10000,
        savedAmount:  2500,
        targetDate:   new Date(year + 1, 11, 31),
        icon:         'security',
        color:        '#16A34A',
        bgColor:      '#DCFCE7',
      },
    });
    console.log('✅  Created sample goal');
  }

  console.log('\n🎉  Seed complete!');
  console.log('──────────────────────────────────');
  console.log('   Email:    demo@fintrack.pro');
  console.log('   Password: Demo@1234');
  console.log('──────────────────────────────────');
}

main()
  .catch((e) => { console.error('❌  Seed failed:', e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
