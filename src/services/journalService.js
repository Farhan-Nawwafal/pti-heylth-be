// import { nanoid } from "nanoid";
// import { findAllJournal, newJournal } from "../repositories/journalRepository.js";

// export const allJournal = async userId => {
//     const result = await findAllJournal(userId);
//     return result;
// };

// export const addJournal = async (data, userId) => {
//     const inputData = {id: nanoid(), ...data};
//     const result = await newJournal(inputData, userId);
//     return result;
// };

import { nanoid } from "nanoid";
import {
  findAllJournal,
  newJournal,
  findJournalById,
  editJournal,
  removeJournalById,
} from "../repositories/journalRepository.js";

export const allJournal = async (userId) => {
  const result = await findAllJournal(userId);
  return result;
};

export const addJournal = async (data, userId) => {
  const inputData = { id: nanoid(), ...data };
  const result = await newJournal(inputData, userId);
  return result;
};

export const updateJournal = async (journalId, userId, data) => {
  const existingJournal = await findJournalById(journalId);
  if (!existingJournal) {
    throw new Error("Jurnal tidak ditemukan.");
  }

  if (existingJournal.userId !== userId) {
    throw new Error(
      "Akses ditolak. Kamu tidak memiliki izin untuk mengubah jurnal ini.",
    );
  }

  const result = await editJournal(journalId, data);
  return result;
};

export const deleteJournal = async (journalId, userId) => {
  const existingJournal = await findJournalById(journalId);
  if (!existingJournal) {
    throw new Error("Jurnal tidak ditemukan.");
  }

  if (existingJournal.userId !== userId) {
    throw new Error("Akses ditolak. Kamu tidak bisa menghapus jurnal ini.");
  }

  return await removeJournalById(journalId);
};
