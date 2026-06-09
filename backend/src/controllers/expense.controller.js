// src/controllers/expense.controller.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// GET /api/expenses
const list = async (req, res) => {
  try {
    const { category, from, to } = req.query;
    const items = await prisma.expense.findMany({
      where: {
        userId: req.user.id,
        ...(category && { categoryId: +category }),
        ...(from || to ? {
          date: {
            ...(from && { gte: new Date(from) }),
            ...(to   && { lte: new Date(to)   }),
          },
        } : {}),
      },
      include: { category: true },
      orderBy: { date: 'desc' },
    });
    return res.json(items);
  } catch (err) {
    console.error('[expense.list]', err);
    return res.status(500).json({ detail: 'Could not fetch expense records.' });
  }
};

// POST /api/expenses
const create = async (req, res) => {
  try {
    const { description, amount, date, categoryId } = req.body;

    if (!description || amount === undefined || !date) {
      return res.status(400).json({ detail: 'description, amount and date are required.' });
    }
    if (isNaN(+amount) || +amount <= 0) {
      return res.status(400).json({ detail: 'amount must be a positive number.' });
    }
    if (isNaN(Date.parse(date))) {
      return res.status(400).json({ detail: 'date is not a valid date string.' });
    }

    const item = await prisma.expense.create({
      data: {
        userId:      req.user.id,
        description,
        amount:      +amount,
        date:        new Date(date),
        ...(categoryId && { categoryId: +categoryId }),
      },
      include: { category: true },
    });
    return res.status(201).json(item);
  } catch (err) {
    console.error('[expense.create]', err);
    return res.status(500).json({ detail: 'Could not create expense record.' });
  }
};

// GET /api/expenses/:id
const getOne = async (req, res) => {
  try {
    const item = await prisma.expense.findFirst({
      where: { id: +req.params.id, userId: req.user.id },
      include: { category: true },
    });
    if (!item) return res.status(404).json({ detail: 'Expense record not found.' });
    return res.json(item);
  } catch (err) {
    console.error('[expense.getOne]', err);
    return res.status(500).json({ detail: 'Could not fetch expense record.' });
  }
};

// PUT /api/expenses/:id
const update = async (req, res) => {
  try {
    const item = await prisma.expense.findFirst({
      where: { id: +req.params.id, userId: req.user.id },
    });
    if (!item) return res.status(404).json({ detail: 'Expense record not found.' });

    const { description, amount, date, categoryId } = req.body;
    if (amount !== undefined && (+amount <= 0 || isNaN(+amount))) {
      return res.status(400).json({ detail: 'amount must be a positive number.' });
    }

    const updated = await prisma.expense.update({
      where: { id: item.id },
      data: {
        ...(description !== undefined && { description }),
        ...(amount      !== undefined && { amount: +amount }),
        ...(date        !== undefined && { date: new Date(date) }),
        ...(categoryId  !== undefined && { categoryId: categoryId ? +categoryId : null }),
      },
      include: { category: true },
    });
    return res.json(updated);
  } catch (err) {
    console.error('[expense.update]', err);
    return res.status(500).json({ detail: 'Could not update expense record.' });
  }
};

// DELETE /api/expenses/:id
const remove = async (req, res) => {
  try {
    const item = await prisma.expense.findFirst({
      where: { id: +req.params.id, userId: req.user.id },
    });
    if (!item) return res.status(404).json({ detail: 'Expense record not found.' });

    await prisma.expense.delete({ where: { id: item.id } });
    return res.status(204).send();
  } catch (err) {
    console.error('[expense.remove]', err);
    return res.status(500).json({ detail: 'Could not delete expense record.' });
  }
};

module.exports = { list, create, getOne, update, remove };
