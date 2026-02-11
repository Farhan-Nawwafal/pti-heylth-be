import { CLIENT_RENEG_LIMIT } from "node:tls";
import { findScreenTimeData } from "../repositories/dashboardRepository.js";
import { log } from "node:console";

export const screenTimeData = async (userId) => {
  const dateNow = new Date();
  const dateWeekAgo = new Date();
  const getDateWeekAgo = dateWeekAgo.setDate(dateNow.getDate() - 7);
  const resultTemp = await findScreenTimeData(userId);
  if (!resultTemp.length) return 0;
  const filterWeeklyScreenTime = resultTemp.filter(
    (st) => st.createdAt >= getDateWeekAgo && st.createdAt <= dateNow
  );

  if (!filterWeeklyScreenTime.length) return 0;

  return filterWeeklyScreenTime;
};
