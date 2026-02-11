import prisma from "../config/prisma.js";

export const findAllJournal = async (userId) =>
  await prisma.journalTracker.findMany({
    where: {
      userId: userId,
    },
    select: {
      id: true,
      mood: true,
      title: true,
      description: true,
      createdAt: true,
      updatedAt: true,
    },
    orderBy: { createdAt: "desc" },
  });

export const newJournal = async (data, userId) =>
  await prisma.journalTracker.create({
    data: {
      id: data.id,
      mood: data.mood,
      title: data.title,
      description: data.description,
      userId: userId,
    },
    select: {
      id: true,
      mood: true,
      title: true,
      description: true,
      createdAt: true,
    },
  });

export const findJournalById = async (journalId) => {
  return await prisma.journalTracker.findUnique({
    where: { id: journalId },
  });
};

export const editJournal = async (journalId, data) => {
  return await prisma.journalTracker.update({
    where: { id: journalId },
    data: {
      mood: data.mood,
      title: data.title,
      description: data.description,
    },
    select: {
      id: true,
      mood: true,
      title: true,
      description: true,
      updatedAt: true,
    },
  });
};

export const removeJournalById = async (journalId) => {
  return await prisma.journalTracker.delete({
    where: { id: journalId },
  });
};
