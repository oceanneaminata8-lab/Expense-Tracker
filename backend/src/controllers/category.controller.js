// src/controllers/category.controller.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// GET /api/categories
const list = async (req, res) => {
  try {
    const { type } = req.query; // optional filter: ?type=income or ?type=expense
    const items = await prisma.category.findMany({
      where: {
        userId: req.user.id,
        ...(type && { type }),
      },
      orderBy: { id: 'asc' },
    });
    return res.json(items);
  } catch (err) {
    console.error('[category.list]', err);
    return res.status(500).json({ detail: 'Could not fetch categories.' });
  }
};

// POST /api/categories
const create = async (req, res) => {
  try {
    const { name, icon, type, tag, color, bgColor } = req.body;

    if (!name || !type) {
      return res.status(400).json({ detail: 'name and type are required.' });
    }
    if (!['income', 'expense'].includes(type)) {
      return res.status(400).json({ detail: 'type must be "income" or "expense".' });
    }

    const item = await prisma.category.create({
      data: {
        userId: req.user.id,
        name,
        icon:    icon    || 'category',
        type,
        tag:     tag     || 'Essential',
        color:   color   || '#2563EB',
        bgColor: bgColor || '#EBF3FF',
      },
    });
    return res.status(201).json(item);
  } catch (err) {
    console.error('[category.create]', err);
    return res.status(500).json({ detail: 'Could not create category.' });
  }
};

// GET /api/categories/:id
const getOne = async (req, res) => {
  try {
    const item = await prisma.category.findFirst({
      where: { id: +req.params.id, userId: req.user.id },
    });
    if (!item) return res.status(404).json({ detail: 'Category not found.' });
    return res.json(item);
  } catch (err) {
    console.error('[category.getOne]', err);
    return res.status(500).json({ detail: 'Could not fetch category.' });
  }
};

// PUT /api/categories/:id
const update = async (req, res) => {
  try {
    const item = await prisma.category.findFirst({
      where: { id: +req.params.id, userId: req.user.id },
    });
    if (!item) return res.status(404).json({ detail: 'Category not found.' });

    const { name, icon, type, tag, color, bgColor } = req.body;
    if (type && !['income', 'expense'].includes(type)) {
      return res.status(400).json({ detail: 'type must be "income" or "expense".' });
    }

    const updated = await prisma.category.update({
      where: { id: item.id },
      data: {
        ...(name    !== undefined && { name }),
        ...(icon    !== undefined && { icon }),
        ...(type    !== undefined && { type }),
        ...(tag     !== undefined && { tag }),
        ...(color   !== undefined && { color }),
        ...(bgColor !== undefined && { bgColor }),
      },
    });
    return res.json(updated);
  } catch (err) {
    console.error('[category.update]', err);
    return res.status(500).json({ detail: 'Could not update category.' });
  }
};

// DELETE /api/categories/:id
const remove = async (req, res) => {
  try {
    const item = await prisma.category.findFirst({
      where: { id: +req.params.id, userId: req.user.id },
    });
    if (!item) return res.status(404).json({ detail: 'Category not found.' });

    await prisma.category.delete({ where: { id: item.id } });
    return res.status(204).send();
  } catch (err) {
    console.error('[category.remove]', err);
    return res.status(500).json({ detail: 'Could not delete category.' });
  }
};

module.exports = { list, create, getOne, update, remove };
