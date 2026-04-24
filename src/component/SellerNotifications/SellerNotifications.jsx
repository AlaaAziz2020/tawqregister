import React, { useEffect, useState } from "react";
import axios from "axios";
import "../SellerNotifications/SellerNotifications.css";
import notifyIcon from "../../assets/cart-notification.jpg";
import SellerServicesUrl from "../../SellerServicesUrl";
import { BaseUrl } from "../../App";

export default function SellerNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(0);


  //  Get Notifications
  async function getNotifications() {
    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get(
        BaseUrl + SellerServicesUrl.GetSellerNotifications,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setNotifications(res.data.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }


  //   try {
  //     const res = await axios.get(
  //       BaseUrl + SellerServicesUrl.GetNotifications,
  //       {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //         },
  //       }
  //     );

  //     setNotifications(res.data.data || []);
  //   } catch (err) {
  //     console.log(err);
  //   } finally {
  //     setLoading(false);
  //   }
  // }

  //  Get Count
  // async function getCount() {
  //   try {
  //     const res = await axios.get(
  //       "https://api.tokalnaja.com/api/count-unread-notifications",
  //       {
  //         headers: {
  //           Authorization: `Bearer ${localStorage.getItem("token")}`,
  //         },
  //       }
  //     );

  //     setCount(res.data.data.unread_count);
  //   } catch (err) {
  //     console.log(err);
  //   }
  // }
  //  Get Count
  // async function getCount() {
  //   try {
  //     const res = await axios.get(
  //       "https://api.tokalnaja.com/api/count-unread-notifications",
  //       {
  //         headers: {
  //           Authorization: `Bearer ${localStorage.getItem("token")}`,
  //         },
  //       }
  //     );

  //     setCount(res.data.data.unread_count);
  //   } catch (err) {
  //     console.log(err);
  //   }
  // }
  async function getCount() {
  const token = localStorage.getItem("token");

  if (!token) {
    console.log("❌ مفيش token");
    return;
  }

  try {
    const res = await axios.get(
      "https://api.tokalnaja.com/api/count-unread-notifications",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("✅ COUNT RESPONSE:", res.data);
    console.log("🔔 unread_count:", res.data.data.unread_count);

    setCount(res.data.data.unread_count);
  } catch (err) {
    console.log("❌ COUNT ERROR:", err.response?.data || err.message);
  }
}

  // Mark all as read
async function markAllAsRead() {
  const token = localStorage.getItem("token");

  try {
    const res = await axios.get(
      "https://api.tokalnaja.com/api/read-notifications",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("✅ READ ALL RESPONSE:", res.data);

    setNotifications([]);
    setCount(0);

    window.dispatchEvent(new Event("notificationUpdated")); // 🔥 مهم

  } catch (err) {
    console.log("❌ READ ALL ERROR:", err.response?.data || err.message);
  }
}
  //  Delete notification
async function deleteNotification(id) {
  try {
    const res = await axios.delete(
      `https://api.tokalnaja.com/api/delete-notifications/${id}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    console.log("🗑 DELETE RESPONSE:", res.data);

    setNotifications((prev) =>
      prev.filter((item) => item.id !== id)
    );

    setCount((prev) => (prev > 0 ? prev - 1 : 0)); 

    window.dispatchEvent(new Event("notificationUpdated"));

  } catch (err) {
    console.log("❌ DELETE ERROR:", err.response?.data || err.message);
  }
}
  useEffect(() => {
    getNotifications();
    getCount();
  }, []);


  return (
    <div className="notifications-page mt-5 pt-5 pb-5 mb-5">
      <div className="notifications-header mt-5 pt-5 pb-5 ">
        <h2 className="mt-5">الإشعارات 🔔 ({count})</h2>
      </div>

      {/*  Mark all */}
      {notifications.length > 0 && (
        <button onClick={markAllAsRead} className="btn btn-primary mb-3 detect-btn" >
          تحديد الكل كمقروء ✔️
        </button>
      )}

      {/*  Notifications */}
   <div className="notifications-container">
  {loading ? (
    <p className="text-center mt-10">جاري التحميل...</p>
  ) : notifications.length === 0 ? (
    <p className="text-center mt-10 text-gray-500">🔕 لا يوجد إشعارات</p>
  ) : (
    notifications.map((item) => (
      <div className="notification-card" key={item.id}>
        
        {/* icon */}
        <div className="notification-avatar">
          <img src={notifyIcon} alt="icon" />
        </div>

        {/* content */}
        <div className="notification-body">
          <h4>{item.title}</h4>
          <p>{item.message}</p>
          <span className="time">الآن</span>
        </div>

        {/* delete */}
        <button
          className="delete-btn"
          onClick={() => deleteNotification(item.id)}
        >
          🗑
        </button>
      </div>
    ))
  )}
</div>
    </div>
  );
}