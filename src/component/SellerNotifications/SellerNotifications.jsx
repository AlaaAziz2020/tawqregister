import React from "react";
import "../SellerNotifications/SellerNotifications.css";
import notifyIcon from "../../assets/cart-notification.jpg"
export default function SellerNotifications() {
  const notifications = [
    {
      id: 1,
      title: "اشعار جديد",
      message: "تم إضافة عرض جديد على منتجاتك المفضلة!",
    },
    {
      id: 2,
      title: "اشعار جديد",
      message: "تم تحديث الأسعار لهذا الأسبوع.",
    },
    {
      id: 3,
      title: "اشعار جديد",
      message: "لديك منتجات في السلة لم تكمل الشراء بعد.",
    },
  ];

  return (
    <div className="notifications-page mt-5 pt-3 pb-5">
      <div className="notifications-header mt-5 pt-5 pb-5">
        <h2>الإشعارات</h2>
      </div>

      <div className="notifications-container mb-5 pb-5">
        {notifications.map((item) => (
          <div className="notification-card" key={item.id}>
            <div className="notification-content ">
              <h4 className="pt-3">{item.title}</h4>
              <p>{item.message}</p>
            </div>

            <div className="notification-icon">
               <img src={notifyIcon} alt="icon" /> 
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}