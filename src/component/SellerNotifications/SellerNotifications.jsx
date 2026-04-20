"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import "../SellerNotifications/SellerNotifications.css";
import notifyIcon from "../../assets/cart-notification.jpg";
import SellerServicesUrl from "../../SellerServicesUrl";
import { BaseUrl } from "../../App";
export default function SellerNotifications() {
  const [notifications, setNotifications] = useState([]);

  async function getNotifications() {
    try {
      const res = await axios.get(
        BaseUrl+SellerServicesUrl.GetSellerNotifications,
        
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setNotifications(res.data.data);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    getNotifications();
  }, []);

  return (
    <div className="notifications-page mt-5 pt-5 pb-5">
      <div className="notifications-header mt-5 pt-5 pb-5">
        <h2>الإشعارات</h2>
      </div>

      <div className="notifications-container">
        {notifications.length === 0 ? (
          <p className="text-center mt-10">لا يوجد إشعارات حالياً</p>
        ) : (
          notifications.map((item) => (
            <div className="notification-card" key={item.id}>
              <div className="notification-content">
                <h4 className="pt-3">{item.title}</h4>
                <p>{item.message}</p>
              </div>

              <div className="notification-icon">
                <img src={notifyIcon} alt="icon" />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}