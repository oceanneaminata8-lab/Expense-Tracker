// src/controllers/goal.controller.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// GET /api/goals
const list = async (req, res) => {
  try {
    const items = await prisma.goal.findMany({
      where:   { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
    });
    // Attach computed progress percentage
    const withProgress = items.map((g) => ({
      ...g,
      progress: g.targetAmount > 0
        ? Math.min(100, Math.round((g.savedAmount / g.targetAmount) * 100))
        : 0,
    }));
    return res.json(withProgress);
  } catch (err) {
    console.error('[goal.list]', err);
    return res.status(500).json({ detail: 'Could not fetch goals.' });
  }
};

// POST /api/goals
const create = async (req, res) => {
  try {
    const { name, description, targetAmount, savedAmount, targetDate, icon, color, bgColor } = req.body;

    if (!name || targetAmount === undefined || !targetDate) {
      return res.status(400).json({ detail: 'name, targetAmount and targetDate are required.' });
    }
    if (isNaN(+targetAmount) || +targetAmount <= 0) {
      return res.status(400).json({ detail: 'targetAmount must be a positive number.' });
    }
    if (isNaN(Date.parse(targetDate))) {
      return res.status(400).json({ detail: 'targetDate is not a valid date string.' });
    }

    const item = await prisma.goal.create({
      data: {
        userId:       req.user.id,
        name,
        description:  description  || '',
        targetAmount: +targetAmount,
        savedAmount:  savedAmount !== undefined ? +savedAmount : 0,
        targetDate:   new Date(targetDate),
        icon:         icon    || 'savings',
        color:        color   || '#2563EB',
        bgColor:      bgColor || '#EBF3FF',
      },
    });
    return res.status(201).json({ ...item, progress: 0 });
  } catch (err) {
    console.error('[goal.create]', err);
    return res.status(500).json({ detail: 'Could not create goal.' });
  }
};

// GET /api/goals/:id
const getOne = async (req, res) => {
  try {
    const item = await prisma.goal.findFirst({
      where: { id: +req.params.id, userId: req.user.id },
    });
    if (!item) return res.status(404).json({ detail: 'Goal not found.' });

    const progress = item.targetAmount > 0
      ? Math.min(100, Math.round((item.savedAmount / item.targetAmount) * 100))
      : 0;

    return res.json({ ...item, progress });
  } catch (err) {
    console.error('[goal.getOne]', err);
    return res.status(500).json({ detail: 'Could not fetch goal.' });
  }
};

// PUT /api/goals/:id
const update = async (req, res) => {
  try {
    const item = await prisma.goal.findFirst({
      where: { id: +req.params.id, userId: req.user.id },
    });
    if (!item) return res.status(404).json({ detail: 'Goal not found.' });

    const { name, description, targetAmount, savedAmount, targetDate, icon, color, bgColor } = req.body;

    if (targetAmount !== undefined && (+targetAmount <= 0 || isNaN(+targetAmount))) {
      return res.status(400).json({ detail: 'targetAmount must be a positive number.' });
    }

    const updated = await prisma.goal.update({
      where: { id: item.id },
      data: {
        ...(name         !== undefined && { name }),
        ...(description  !== undefined && { description }),
        ...(targetAmount !== undefined && { targetAmount: +targetAmount }),
        ...(savedAmount  !== undefined && { savedAmount:  +savedAmount  }),
        ...(targetDate   !== undefined && { targetDate: new Date(targetDate) }),
        ...(icon         !== undefined && { icon }),
        ...(color        !== undefined && { color }),
        ...(bgColor      !== undefined && { bgColor }),
      },
    });

    const progress = updated.targetAmount > 0
      ? Math.min(100, Math.round((updated.savedAmount / updated.targetAmount) * 100))
      : 0;

    return res.json({ ...updated, progress });
  } catch (err) {
    console.error('[goal.update]', err);
    return res.status(500).json({ detail: 'Could not update goal.' });
  }
};

// DELETE /api/goals/:id
const remove = async (req, res) => {
  try {
    const item = await prisma.goal.findFirst({
      where: { id: +req.params.id, userId: req.user.id },
    });
    if (!item) return res.status(404).json({ detail: 'Goal not found.' });

    await prisma.goal.delete({ where: { id: item.id } });
    return res.status(204).send();
  } catch (err) {
    console.error('[goal.remove]', err);
    return res.status(500).json({ detail: 'Could not delete goal.' });
  }
};

module.exports = { list, create, getOne, update, remove };
