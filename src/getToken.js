import { getToken } from "firebase/messaging";
import { messaging } from "./firebase";

export const getMyToken = async () => {
  const permission = await Notification.requestPermission();

  if (permission === "granted") {
    const token = await getToken(messaging, {
      vapidKey: "BCfBkhz_FDTAN58c_BL16zaY2Exdq9YBu-AlIZ94lwSYjIK6-X4F9A4SGb82oogAvy8K-zjeOutXiCbjVYtyD5I",
    });

    console.log("🔥 TOKEN:", token);
  }
};