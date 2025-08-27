import cron from "node-cron";
import { User } from "../models/userModel.js";

export const removeUnverifiedAccounts = () => {
  cron.schedule("*/5 * * * *", async () => {
    try {
      const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);

      // store the result
      const result = await User.deleteMany({
        isVerified: false,
        createdAt: { $lt: thirtyMinutesAgo },
      });

      if (result.deletedCount > 0) {
        console.log(`🗑️ Deleted ${result.deletedCount} unverified accounts`);
      }
    } catch (err) {
      console.error("❌ Error in removeUnverifiedAccounts cron job:", err);
    }
  });
};
