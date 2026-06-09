// src/controllers/dashboard.controller.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const dashboard = async (req, res) => {
  try {
    const userId = req.user.id;
    const now    = new Date();

    // ── 1. All-time totals ───────────────────────────────────────────────
    const [incomeAgg, expenseAgg] = await Promise.all([
      prisma.income.aggregate({
        where: { userId },
        _sum: { amount: true },
      }),
      prisma.expense.aggregate({
        where: { userId },
        _sum: { amount: true },
      }),
    ]);

    const totalIncome   = incomeAgg._sum.amount   || 0;
    const totalExpenses = expenseAgg._sum.amount  || 0;
    const balance       = totalIncome - totalExpenses;
    const savingsRate   = totalIncome > 0
      ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 1000) / 10
      : 0;

    // ── 2. Monthly chart — last 6 months ────────────────────────────────
    const monthlyChart = [];
    for (let i = 5; i >= 0; i--) {
      const d     = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const start = new Date(d.getFullYear(), d.getMonth(), 1);
      const end   = new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59);

      const [mIncome, mExpense] = await Promise.all([
        prisma.income.aggregate({
          where: { userId, date: { gte: start, lte: end } },
          _sum: { amount: true },
        }),
        prisma.expense.aggregate({
          where: { userId, date: { gte: start, lte: end } },
          _sum: { amount: true },
        }),
      ]);

      monthlyChart.push({
        month:    d.toLocaleString('en-US', { month: 'short' }),
        year:     d.getFullYear(),
        income:   mIncome._sum.amount  || 0,
        expenses: mExpense._sum.amount || 0,
      });
    }

    // ── 3. Expenses by category ──────────────────────────────────────────
    const expensesByCategory = await prisma.expense.groupBy({
      by: ['categoryId'],
      where: { userId },
      _sum: { amount: true },
      orderBy: { _sum: { amount: 'desc' } },
    });

    // Enrich with category name & colour
    const categoryIds = expensesByCategory
      .filter((e) => e.categoryId)
      .map((e) => e.categoryId);

    const categories = await prisma.category.findMany({
      where: { id: { in: categoryIds } },
    });
    const catMap = Object.fromEntries(categories.map((c) => [c.id, c]));

    const expensesByCategoryFormatted = expensesByCategory.map((e) => {
      const cat = e.categoryId ? catMap[e.categoryId] : null;
      return {
        categoryId: e.categoryId,
        name:       cat?.name    || 'Uncategorised',
        color:      cat?.color   || '#64748B',
        bgColor:    cat?.bgColor || '#F1F5F9',
        icon:       cat?.icon    || 'category',
        amount:     e._sum.amount || 0,
      };
    });

    // ── 4. Income by category ────────────────────────────────────────────
    const incomeByCategory = await prisma.income.groupBy({
      by: ['categoryId'],
      where: { userId },
      _sum: { amount: true },
      orderBy: { _sum: { amount: 'desc' } },
    });

    const incomeCategoryIds = incomeByCategory
      .filter((e) => e.categoryId)
      .map((e) => e.categoryId);

    const incomeCategories = await prisma.category.findMany({
      where: { id: { in: incomeCategoryIds } },
    });
    const incomeCatMap = Object.fromEntries(incomeCategories.map((c) => [c.id, c]));

    const incomeByCategoryFormatted = incomeByCategory.map((e) => {
      const cat = e.categoryId ? incomeCatMap[e.categoryId] : null;
      return {
        categoryId: e.categoryId,
        name:       cat?.name    || 'Uncategorised',
        color:      cat?.color   || '#64748B',
        bgColor:    cat?.bgColor || '#F1F5F9',
        icon:       cat?.icon    || 'category',
        amount:     e._sum.amount || 0,
      };
    });

    // ── 5. Recent transactions — last 5 (income + expenses combined) ────
    const [recentIncome, recentExpenses] = await Promise.all([
      prisma.income.findMany({
        where:   { userId },
        include: { category: true },
        orderBy: { date: 'desc' },
        take: 5,
      }),
      prisma.expense.findMany({
        where:   { userId },
        include: { category: true },
        orderBy: { date: 'desc' },
        take: 5,
      }),
    ]);

    const recentTransactions = [
      ...recentIncome.map((t)  => ({ ...t, type: 'income'  })),
      ...recentExpenses.map((t) => ({ ...t, type: 'expense' })),
    ]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);

    // ── 6. Goals summary ─────────────────────────────────────────────────
    const goals = await prisma.goal.findMany({
      where:   { userId },
      orderBy: { createdAt: 'desc' },
    });

    const goalsSummary = goals.map((g) => ({
      ...g,
      progress: g.targetAmount > 0
        ? Math.min(100, Math.round((g.savedAmount / g.targetAmount) * 100))
        : 0,
    }));

    // ── 7. Current month snapshot ─────────────────────────────────────────
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthEnd   = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const [monthIncome, monthExpenses] = await Promise.all([
      prisma.income.aggregate({
        where: { userId, date: { gte: monthStart, lte: monthEnd } },
        _sum: { amount: true },
      }),
      prisma.expense.aggregate({
        where: { userId, date: { gte: monthStart, lte: monthEnd } },
        _sum: { amount: true },
      }),
    ]);

    const currentMonthIncome   = monthIncome._sum.amount   || 0;
    const currentMonthExpenses = monthExpenses._sum.amount || 0;

    // ── Response ──────────────────────────────────────────────────────────
    return res.json({
      // All-time
      total_income:    totalIncome,
      total_expenses:  totalExpenses,
      balance,
      savings_rate:    savingsRate,

      // Current month
      current_month: {
        income:   currentMonthIncome,
        expenses: currentMonthExpenses,
        balance:  currentMonthIncome - currentMonthExpenses,
      },

      // Charts
      monthly_chart:           monthlyChart,
      expenses_by_category:    expensesByCategoryFormatted,
      income_by_category:      incomeByCategoryFormatted,

      // Lists
      recent_transactions: recentTransactions,
      goals:               goalsSummary,
    });
  } catch (err) {
    console.error('[dashboard]', err);
    return res.status(500).json({ detail: 'Could not load dashboard data.' });
  }
};

module.exports = { dashboard };
