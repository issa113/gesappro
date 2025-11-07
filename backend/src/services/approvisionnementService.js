const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getAll = async () => {
  return prisma.approvisionnement.findMany({ orderBy: { createdAt: 'desc' } });
};

const create = async (data) => {
  return prisma.approvisionnement.create({ data });
};

const remove = async (id) => {
  return prisma.approvisionnement.delete({ where: { id: Number(id) } });
};

module.exports = { getAll, create, remove };
