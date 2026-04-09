import React, { useEffect, useState } from "react";
import "./Categories.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { BaseUrl } from "../../App";
import BuyerServicesUrl from "../../BuyerServicesUrl";
import Slider from "../Slider/Slider";

export default function Categories() {
  const navigate = useNavigate();
  // const { t } = useTranslation();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  

  const staticCategories = [
    { id: "market", name: "السوق", icon: "fa-store" },
    { id: "games", name: "ألعاب", icon: "fa-gamepad" },
    { id: "furniture", name: "أثاث", icon: "fa-couch" },
          { id: "books", name: "كتب", icon: "fa-book" },

  ];

  const nameMapping = {
    "العاب": "ألعاب",
    "اثاث": "أثاث",
    "كتب": "كتب",
"الكترونيات": "الكتروني",
    "سوق": "السوق",
  };

  const categoryIcons = {
    "الكتروني": "fa-mobile-screen-button",
    "ازياء": "fa-shirt",
    "صحه": "fa-heart-pulse",
    "مطبخ": "fa-utensils",
    "ألعاب": "fa-gamepad",
    "السوق": "fa-store",
    "أثاث": "fa-couch",
    "كتب": "fa-book",
  };

  useEffect(() => {
    getCategories();
    // eslint-disable-next-line
  }, []);

  const getCategories = async () => {
    try {
      setLoading(true);
      const response = await axios.get(BaseUrl + BuyerServicesUrl.GetCategories);
      const rawCategories = response.data?.data?.data || [];
console.log(rawCategories);

      const formattedCategories = rawCategories.map((cat) => {
        const displayName = nameMapping[cat.name] || cat.name;
        return {
          id: cat.id,
          name: displayName,
          icon: categoryIcons[displayName] || "fa-layer-group",
        };
      });

      const merged = [
        ...staticCategories,
        ...formattedCategories.filter(
          (cat) => !staticCategories.some((s) => s.name === cat.name)
        ),
      ];

      setCategories(merged);
    } catch (err) {
      console.error(err);
      setError("categoriesError");
    } finally {
      setLoading(false);
    }
  };

  // if (loading) return <p className="text-center">{("loading")}</p>;
  if (loading) return <p className="text-center">جاري التحميل...</p>;

  if (error) return <p className="text-center text-danger">{error}</p>;


  return (

    <div className="customer-categories-section mt-5">
      <div className="container">
        {/* <h2 className="customer-categories-title">{("categories")}</h2> */}
        <h2 className="customer-categories-title">الفئات</h2>

        <Slider
          items={categories}
          // onItemClick={(index) => {
          //   const cat = categories[index];
          //   // navigate("/categoryProducts", { state: { categoryName: cat.name } });
          //   navigate(`/categoryProducts?category=${encodeURIComponent(cat.name)}`);

          // }}
          onItemClick={(cat) => {
  navigate(`/categoryProducts?category=${encodeURIComponent(cat.name)}`);
}}
        />

      </div>
    </div>

  );
}
