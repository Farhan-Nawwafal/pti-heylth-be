import { screenTimeData } from "../services/dashboardService.js";

export const lineChartController = async (req, res) => {
  const result = await screenTimeData(req.user.id);
  if(result.length === 0 || !result) {
    return res.status(200).json({
      success: true,
      message: "You do not have any screen time tracker!",
    });
  }
  
  return res.status(200).json({
    success: true,
    message: "Success to get screen time tracker!",
    data: result.map((r) => ({
      duration: r.duration,
      date: r.createdAt.toLocaleDateString(),
    })),
  });
};
