import axios from "axios";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { BaseUrl } from "../../App";

export default function PaymentResult() {
  const navigate = useNavigate();

  useEffect(() => {
    async function handlePaymentResult() {
const query = new URLSearchParams(window.location.search);

const success =
  query.get("success") ||
  query.get("status") ||
  query.get("txn_response_code");

const isSuccess =
  success === "true" ||
  success === "TRUE" ||
  success === "APPROVED";
      const cartId = localStorage.getItem("cartId");

      if (isSuccess  && cartId) {
        try {
          await axios.post(
            `${BaseUrl}user/send-order`,
            {
              cart_id: cartId,
              payment_methode: "visa",
              source: "web",
            },
            {
              headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
                Accept: "application/json",
              },
            }
          );
        } catch (err) {
          console.log("Order error:", err.response?.data);
        }
      }

      // ✅ UI
      if (success === "true") {
        Swal.fire({
          title: "تم الدفع بنجاح 🎉",
          text: "شكراً لطلبك ✔️",
          icon: "success",
          confirmButtonText: "عرض الطلبات",
          showCloseButton: true,
        }).then((result) => {
          if (result.isConfirmed) {
            navigate("/confirmedorders");
          }
        });
      } else if (success === "false") {
        Swal.fire({
          title: "فشل الدفع ❌",
          text: "حاولي مرة أخرى أو اختاري طريقة دفع أخرى",
          icon: "error",
          confirmButtonText: "الرجوع للسلة",
          showCloseButton: true,
        }).then((result) => {
          if (result.isConfirmed) {
            navigate("/cart");
          }
        });
      } else {
        Swal.fire({
          title: "جارٍ التحقق...",
          text: "يرجى الانتظار قليلاً",
          icon: "info",
          timer: 2000,
          showConfirmButton: false,
        }).then(() => {
          navigate("/");
        });
      }
    }

    handlePaymentResult();
  }, [navigate]);

  return <h2 className="text-center mt-5">جاري التحقق من الدفع...</h2>;
}