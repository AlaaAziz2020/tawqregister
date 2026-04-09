import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
// import { useTranslation } from "react-i18next";

import lock from "../../assets/lock-icon.png";
import rateproduct from "../../assets/rateproduct.png";
import "./Home.css";
import Categories from "../Categories/Categories";
import SuccessPartners from "../SuccessPartners/SuccessPartners";
import { MdBrokenImage } from "react-icons/md";
import { BaseUrl } from "../../App";
import BuyerServicesUrl from "../../BuyerServicesUrl";
import { fetchHomeData } from "../../services/home.service";
import { fetchFavorites } from "../../services/favorite.service";
import { ToastContainer, toast } from "react-toastify";
import placeholder from "../../assets/placeholder.jpg";

export default function Home() {
  const navigate = useNavigate();
  // const { t } = useTranslation();

  const [banners, setBanners] = useState([]);
  const [products, setProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);
const [cartItems, setCartItems] = useState([]);
const [outOfStock, setOutOfStock] = useState([]);
const [checkedStock, setCheckedStock] = useState(false);

  /* ===== TOGGLE FAVORITE (Optimistic UI) ===== */
  // const toggleFavorite = async (e, productId, type) => {
  //   e.stopPropagation();
  //   const token = localStorage.getItem("token");

  //   const updateList = (list) =>
  //     list.map((p) =>
  //       p.id === productId
  //         ? { ...p, isFavorite: !p.isFavorite }
  //         : p
  //     );

  //   // ⭐ استخدمي prev دايماً
  //   if (type === "featured") {
  //     setFeaturedProducts((prev) => updateList(prev));
  //   } else {
  //     setProducts((prev) => updateList(prev));
  //   }

  //   try {
  //     const url =
  //       BaseUrl +
  //       BuyerServicesUrl.AddProductToFavorites.replace(
  //         "{id}",
  //         productId
  //       );

  //     await axios.get(url, {
  //       headers: { Authorization: `Bearer ${token}` },
  //     });
  //   } catch (err) {
  //     console.error(err);

  //     // rollback
  //     if (type === "featured") {
  //       setFeaturedProducts((prev) => updateList(prev));
  //     } else {
  //       setProducts((prev) => updateList(prev));
  //     }
  //   }
  // };

//   const toggleFavorite = async (e, productId, type) => {
//     e.stopPropagation();
//     const token = localStorage.getItem("token");

//     const updateList = (list) =>
//       list.map((item) =>
//         item.id === productId
//           ? { ...item, isFavorite: !item.isFavorite }
//           : item
//       );

//     // ⭐ غير اللون فورًا
//     if (type === "featured") {
//       setFeaturedProducts((prev) => updateList(prev));
//     } else {
//       setProducts((prev) => updateList(prev));
//     }

//     try {
//       const res = await axios.get(
//         BaseUrl + BuyerServicesUrl.AddProductToFavorites.replace("{id}", productId),
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       // if (res.data.status === 200) {
//       //   toast.success(res.data.message);
//       // }
//       if (res.data.status === 200) {
//   toast.success("تم تحديث المفضلة بنجاح ");
// }

//     } catch (err) {
//       // ❌ لو فشل رجعيه
//       if (type === "featured") {
//         setFeaturedProducts((prev) => updateList(prev));
//       } else {
//         setProducts((prev) => updateList(prev));
//       }
//       toast.error("فشل تحديث المفضلة ❌");
//     }

//   };
// const toggleFavorite = async (e, productId, type) => {
//   e.stopPropagation();
//   const token = localStorage.getItem("token");

//   const currentList =
//     type === "featured" ? featuredProducts : products;

//   const targetItem = currentList.find(
//     (item) => item.id === productId
//   );

//   const wasFavorite = targetItem?.isFavorite;
//   const updateList = (list) =>
//     list.map((item) =>
//       item.id === productId
//         ? { ...item, isFavorite: !item.isFavorite }
//         : item
//     );

//   if (type === "featured") {
//     setFeaturedProducts((prev) => updateList(prev));
//     console.log(featuredProducts);
// console.log(products);
//   } else {
//     setProducts((prev) => updateList(prev));
//   }

//   try {
//     await axios.get(
//       BaseUrl +
//         BuyerServicesUrl.AddProductToFavorites.replace("{id}", productId),
//       { headers: { Authorization: `Bearer ${token}` } }
//     );

//  if (!wasFavorite) {
//   toast.success("تمت الإضافة إلى المفضلة ");
// } else {
//   toast("تمت الإزالة من المفضلة ", {
//     style: {
//       background: "#ff7100;",
//       color: "#fff",
//     },
//     icon: "",
//   });
// }

//   } catch (err) {
//     const errorMessage = err.response?.data?.data;

//     if (errorMessage?.toLowerCase().includes("stock")) {
//       toast.error("المنتج غير متوفر حالياً ❌");
//     } else {
//       toast.error("حدث خطأ أثناء الإضافة ❌");
//     }
//   }
// };
const toggleFavorite = async (e, productId, type) => {
  e.stopPropagation();
  const token = localStorage.getItem("token");

if (!token) {
toast.info("يجب تسجيل الدخول لإضافة المنتج إلى المفضلة ❤️");
  return;
}

  const currentList =
    type === "featured" ? featuredProducts : products;

  const targetItem = currentList.find(
    (item) => item.id === productId
  );

  const wasFavorite = targetItem?.isFavorite;

  const updateList = (list) =>
    list.map((item) =>
      item.id === productId
        ? { ...item, isFavorite: !item.isFavorite }
        : item
    );

  if (type === "featured") {
    setFeaturedProducts((prev) => updateList(prev));
  } else {
    setProducts((prev) => updateList(prev));
  }

  try {
    await axios.get(
      BaseUrl +
        BuyerServicesUrl.AddProductToFavorites.replace("{id}", productId),
      { headers: { Authorization: `Bearer ${token}` } }
    );

    if (!wasFavorite) {
      toast.success("تمت الإضافة إلى المفضلة ");
    } else {
      toast("تمت الإزالة من المفضلة ", {
        style: {
          background: "#ff7100",
          color: "#fff",
        },
      });
    }
  } catch (err) {
    if (type === "featured") {
      setFeaturedProducts((prev) => updateList(prev));
    } else {
      setProducts((prev) => updateList(prev));
    }

    toast.error("حدث خطأ أثناء تحديث المفضلة ❌");
  }
};

  /* ===== ADD TO CART ===== */
  // const addToCart = async (productId) => {
  //   const token = localStorage.getItem("token");

  //   if (!token) {
  //     navigate("/login");
  //     return;
  //   }

  //   try {
  //     await axios.post(
  //       `${BaseUrl}${BuyerServicesUrl.AddToCart}`,
  //       {
  //         product_id: productId,
  //         quantity: 1,
  //       },
  //       {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //           Accept: "application/json",
  //         },
  //       }
  //     );

  //     window.dispatchEvent(new Event("cartUpdated"));
  //   } catch (err) {
  //     console.error(err.response?.data || err);
  //   }
  // };
//   const addToCart = async (productId) => {
//   const token = localStorage.getItem("token");

//   if (!token) {
//     navigate("/login");
//     return;
//   }

//   try {
//     await axios.post(
//       `${BaseUrl}${BuyerServicesUrl.AddToCart}`,
//       {
//         product_id: productId,
//         quantity: 1,
//       },
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           Accept: "application/json",
//         },
//       }
//     );

//     window.dispatchEvent(
//       new CustomEvent("cartUpdated", {
//         detail: "increment",
//       })
//     );

//     toast.success("تمت الإضافة إلى السلة 🛒");
//   } catch (err) {
//     console.error(err.response?.data || err);
//   }
// };
const isProductInCart = async (productId, token) => {
  try {
    const res = await axios.get(
      `${BaseUrl}${BuyerServicesUrl.ShowCart}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      }
    );

    const cartItems = res.data?.data?.items || [];

    return cartItems.some(
      (item) => item.id_product === productId ||
                item.product?.id === productId
    );

  } catch (err) {
    // 👇 دي أهم نقطة
    if (err.response?.status === 404) {
      // مفيش cart لسه → يبقى المنتج مش موجود
      return false;
    }

    console.error("ShowCart error:", err.response?.data);
    return false;
  }
};
// const addToCart = async (productId) => {
//   const token = localStorage.getItem("token");

//   if (!token) {
//     navigate("/login");
//     return;
//   }

//   try {
//     await axios.post(
//       `${BaseUrl}${BuyerServicesUrl.AddToCart}`,
//       {
//         product_id: productId,
//         quantity: 1,
//       },
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           Accept: "application/json",
//         },
//       }
//     );

//     window.dispatchEvent(
//       new CustomEvent("cartUpdated", {
//         detail: "increment",
//       })
//     );

//     toast.success("تمت الإضافة إلى السلة 🛒");

//   } catch (err) {
//     const message =
//       err.response?.data?.data ||
//       err.response?.data?.message ||
//       "";

//     if (message.toLowerCase().includes("stock")) {
//       toast.error("المنتج غير متوفر حالياً ❌");
//     } else {
//       toast.error("حدث خطأ أثناء الإضافة ❌");
//     }

//     console.error(err.response?.data);
//   }
// };

  // useEffect(() => {
  //   const token = localStorage.getItem("token");
  //   if (!token) navigate("/login");
  // }, [navigate]);

  // useEffect(() => {
  //   const fetchHome = async () => {
  //     try {
  //       const token = localStorage.getItem("token");
  //       const data = await fetchHomeData(token);
  //       setBanners(data.banners || []);
  //       setFeaturedProducts(data.featuredProducts || []);
  //       console.log(data);
  //       setProducts(data.products || []);
  //     } catch (error) {
  //       if (error.response?.status === 401) navigate("/login");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   fetchHome();
  // }, [navigate]);

  // useEffect(() => {
  //   const fetchHome = async () => {
  //     try {
  //       const token = localStorage.getItem("token");
  //       const data = await fetchHomeData(token);
  //       setBanners(data.banners || []);
  //       setFeaturedProducts(data.featuredProducts || []);
  //       console.log(data);
  //       setProducts(data.products || []);
  //     } catch (error) {
  //       if (error.response?.status === 401) navigate("/login");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   fetchHome();
  // }, [navigate]);

  
// const addToCart = async (productId) => {
//   const token = localStorage.getItem("token");

//   if (!token) {
//     navigate("/login");
//     return;
//   }

//   // ✅ منع التكرار
//   const alreadyInCart = await isProductInCart(productId, token);

//   if (alreadyInCart) {
//     toast.info("المنتج موجود بالفعل في السلة 🛒");
//     return;
//   }

//   try {
//     await axios.post(
//       `${BaseUrl}${BuyerServicesUrl.AddToCart}`,
//       {
//         product_id: productId,
//         quantity: 1,
//       },
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           Accept: "application/json",
//         },
//       }
//     );

//     window.dispatchEvent(
//       new CustomEvent("cartUpdated", { detail: "increment" })
//     );

//     toast.success("تمت الإضافة إلى السلة 🛒");
//   } catch (err) {
//     toast.error("حدث خطأ أثناء الإضافة ❌");
//     console.error(err.response?.data);
//   }
// };
// const addToCart = async (productId) => {
//   const token = localStorage.getItem("token");

//   // if (!token) {
//   //   navigate("/login");
//   //   return;
//   // }

//   const alreadyInCart = await isProductInCart(productId, token);

//   if (alreadyInCart) {
//     toast.info("المنتج موجود بالفعل في السلة 🛒");
//     setCartItems((prev) => [...prev, productId]);
//     return;
//   }

//   try {
//     await axios.post(
//       `${BaseUrl}${BuyerServicesUrl.AddToCart}`,
//       {
//         product_id: productId,
//         quantity: 1,
//       },
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           Accept: "application/json",
//         },
//       }
//     );

//     setCartItems((prev) => [...prev, productId]);

//     window.dispatchEvent(
//       new CustomEvent("cartUpdated", { detail: "increment" })
//     );

//     toast.success("تمت الإضافة إلى السلة 🛒");

//   } catch (err) {
//     toast.error("حدث خطأ أثناء الإضافة ❌");
//   }
// };
// const addToCart = async (productId) => {
//   const token = localStorage.getItem("token");

//   const alreadyInCart = await isProductInCart(productId, token);

//   if (alreadyInCart) {
//     toast.info("المنتج موجود بالفعل في السلة 🛒");
//     setCartItems((prev) => [...prev, productId]);
//     return;
//   }

//   try {
//     await axios.post(
//       `${BaseUrl}${BuyerServicesUrl.AddToCart}`,
//       {
//         product_id: productId,
//         quantity: 1,
//       },
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           Accept: "application/json",
//         },
//       }
//     );
// toast.success("تمت الإضافة إلى السلة 🛒");

// window.dispatchEvent(
//   new CustomEvent("cartUpdated", {
//     detail: "increment",
//   })
// );
//     // ✅ نجاح → يتحط في cart
//     setCartItems((prev) => [...prev, productId]);

//     toast.success("تمت الإضافة إلى السلة 🛒");

//   }
//   //  catch (err) {
//   //   const message = err.response?.data?.data || "";

//   //   // ❌ out of stock
//   //   if (message.toLowerCase().includes("stock")) {
//   //     setOutOfStock((prev) => [...prev, productId]);
//   //   }

//   //   // ❌ مفيش toast error
//   // }
//   catch (err) {
//   const message = err.response?.data?.data || "";

//   if (message.toLowerCase().includes("stock")) {
//     setOutOfStock((prev) => [...prev, productId]);

//     toast.info("المنتج غير متوفر حالياً 🚫");
//   }
// }
// };
// const addToCart = async (productId) => {
//   const token = localStorage.getItem("token");

//   if (!token) {
//     toast.info("سجّل دخول الأول علشان تضيف للسلة 🛒");
//     return;
//   }

//   const alreadyInCart = await isProductInCart(productId, token);

//   if (alreadyInCart) {
//     toast.info("المنتج موجود بالفعل في السلة 🛒");
//     return;
//   }

//   try {
//     await axios.post(
//       `${BaseUrl}${BuyerServicesUrl.AddToCart}`,
//       {
//         product_id: productId,
//         quantity: 1,
//       },
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           Accept: "application/json",
//         },
//       }
//     );

//     toast.success("تمت الإضافة إلى السلة 🛒");

//     window.dispatchEvent(
//       new CustomEvent("cartUpdated", {
//         detail: "increment",
//       })
//     );

//     setCartItems((prev) => [...prev, productId]);

//   } catch (err) {
//     const message = err.response?.data?.data || "";

//     // ❌ different seller
//     if (message.toLowerCase().includes("same saller")) {
//       toast.error("لا يمكن إضافة منتجات من بائع مختلف ❌");
//     }

//     // ❌ out of stock
//     else if (message.toLowerCase().includes("stock")) {
//       setOutOfStock((prev) => [...prev, productId]);
//       toast.info("المنتج غير متوفر حالياً 🚫");
//     }

//     // ❌ fallback
//     else {
//       toast.error("حدث خطأ أثناء الإضافة ❌");
//     }
//   }
// };
const addToCart = async (productId) => {
  const token = localStorage.getItem("token");

  if (!token) {
    toast.info("يرجى تسجيل الدخول أولا    🛒");
    return;
  }

  if (cartItems.includes(productId)) {
    toast.info("المنتج موجود بالفعل في السلة 🛒");
    return;
  }

  try {
    await axios.post(
      `${BaseUrl}${BuyerServicesUrl.AddToCart}`,
      {
        product_id: productId,
        quantity: 1,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      }
    );

    toast.success("تمت الإضافة إلى السلة 🛒");

    // ✅ ضيفيه مرة واحدة بس
    setCartItems((prev) => [...prev, productId]);

    window.dispatchEvent(
      new CustomEvent("cartUpdated", {
        detail: "increment",
      })
    );

  } catch (err) {
    const message =
      err.response?.data?.data ||
      err.response?.data?.message ||
      "";

    if (message.toLowerCase().includes("stock")) {
      setOutOfStock((prev) => [...prev, productId]);
      toast.info("غير متوفر حالياً 🚫");
    } else {
      toast.error("حدث خطأ أثناء الإضافة ❌");
    }
  }
};
// useEffect(() => {
//   const fetchHome = async () => {
//     try {
//       const token = localStorage.getItem("token");

//       const homeData = await fetchHomeData(token);

//       let favorites = [];
//       if (token) {
//         favorites = await fetchFavorites(token);
//       }

//       const favoriteIds = favorites.map((fav) => fav.id);

//       const mergeFavorites = (list) =>
//         list.map((item) => ({
//           ...item,
//           isFavorite: favoriteIds.includes(item.id),
//         }));

//       setBanners(homeData.banners || []);
//       setFeaturedProducts(mergeFavorites(homeData.featuredProducts || []));
//       setProducts(mergeFavorites(homeData.products || []));
//     } catch (error) {
//       console.error("Home error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchHome();
// }, []);
useEffect(() => {
  if (!products.length && !featuredProducts.length) return;

  const checkStockFromData = (list) =>
    list
      .filter(
        (item) =>
          item.quantity === 0 ||
          item.quantity === "0" ||
          item.status === "out_of_stock" ||
          item.status === "out of stock" ||
          item.status === "unavailable"
      )
      .map((item) => item.id);

  const allOut = [
    ...checkStockFromData(products),
    ...checkStockFromData(featuredProducts),
  ];

  setOutOfStock([...new Set(allOut)]);
  setCheckedStock(true);
}, [products, featuredProducts]);
useEffect(() => {
  window.scrollTo(0, 0);
}, []);
// useEffect(() => {
//   const fetchHome = async () => {
//     try {
//       const token = localStorage.getItem("token") || null;

//       const homeData = await fetchHomeData(token);

//       let favoriteIds = [];

//       if (token) {
//         const favorites = await fetchFavorites(token);
//         favoriteIds = favorites.map((fav) => fav.id);
//       }

//       const mergeFavorites = (list) =>
//         list.map((item) => ({
//           ...item,
//           isFavorite: favoriteIds.includes(item.id),
//         }));

//       setBanners(homeData.bannars || []);
//       setFeaturedProducts(
//   mergeFavorites(homeData.ProductToqTajah || [])
//       );
//       setProducts(
//         mergeFavorites(homeData.products || [])
//       );
// setCheckedStock(true);
//     } catch (error) {
//       console.error("Home error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchHome();
// }, []);
useEffect(() => {
  const fetchHome = async () => {
    try {
      const token = localStorage.getItem("token") || null;

      const homeData = await fetchHomeData(token);

      let favoriteIds = [];

      if (token) {
        const favorites = await fetchFavorites(token);
        favoriteIds = favorites.map((fav) => fav.id);
      }

      const mergeFavorites = (list) =>
        list.map((item) => ({
          ...item,
          isFavorite: favoriteIds.includes(item.id),
        }));

      setBanners(homeData.bannars || []);
      setFeaturedProducts(mergeFavorites(homeData.ProductToqTajah || []));
      setProducts(mergeFavorites(homeData.products || []));
    } catch (error) {
      console.error("Home error:", error);
    }
  };

  fetchHome();

  // 👇 هنا السحر
  setTimeout(() => {
    setLoading(false);
  }, 1000); // 1 ثانية بس
}, []);
useEffect(() => {
    if (!banners.length) return;
    const interval = setInterval(() => setCurrent((prev) => (prev + 1) % banners.length), 5000);
    return () => clearInterval(interval);
  }, [banners]);

  // if (loading) return <div className="text-center mt-5 pt-5"><h4>{("loading")}</h4></div>;
// {loading && (
//   <div className="text-center my-5">
//     <div className="spinner-border text-primary"></div>
//   </div>
// )}

  // const imgWrapStyle = {
  //   width: "100%",
  //   height: "200px",
  //   borderRadius: "12px",
  //   overflow: "hidden",
  //   background: "#f6f6f6",
  //   display: "flex",
  //   alignItems: "center",
  //   justifyContent: "center",
  //   position: "relative", // Required for absolute heart icon
  // };
  const imgWrapStyle = {
    width: "100%",
    height: "220px", 
    borderRadius: "16px",
    overflow: "hidden",
    background: "#f3f3f3",
    position: "relative",
  };

  // const imgStyle = {
  //   width: "100%",
  //   height: "100%",
  //   objectFit: "cover",
  //   display: "block",
  // };
  const imgStyle = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  };

// {loading && (
//   <div className="text-center my-5">
//     <div className="spinner-border text-primary"></div>
//   </div>
// )}
if (loading) {
  return (
    <div className="home-loader mt-5 mb-5" style={{minHeight:"100vh"}}>
      <div className="home-spinner mb-5"></div>
      <p>جاري تحميل الصفحة...</p>
    </div>
  );
}
  return (
    <div className="hero-wrapper pt-5 mt-4">
      <ToastContainer
        position="bottom-right"
        autoClose={2000}
        rtl
        theme="colored"
      />
      {/* ... Hero Section remains same ... */}
      <div className="hero-container">
        <div className="hero-left">
          {banners.map((img, index) => (
            <img key={index} src={img} alt="banner" className={`slide-image ${index === current ? "fade-in" : ""}`} />
          ))}
        </div>
        <div className="hero-right">
          <span className="hero-tag">
            <img className="lock" src={lock} alt="secure" />
            {/* <p className="web-text mb-0">{("heroTag")}</p> */}
            <p className="web-text mb-0">
              أفضل موقع للتسوق الإلكتروني
            </p>

          </span>
          {/* <h1 className="hero-heading">{("heroTitle")}</h1> */}
          <h1 className="hero-heading">أفضل العروض بين يديك</h1>

          {/* <p className="web-order">{("heroDesc")}</p> */}
          <p className="web-order">
            نوفر لك منتجات متنوعة من أفضل التجار بأفضل الأسعار
          </p>
          <div className="products-info">
            {/* <button className="customerbtn" onClick={() => navigate("/offerstawq")}>{("shopNow")}</button>
            <Link to="/offerstawq" className="products-link-anchor">{("viewAll")}</Link> */}
            {/* <button className="customerbtn">تسوق الآن</button> */}
            <button className="customerbtn" onClick={() => navigate("/productlist")}>
              تسوق الآن
            </button>
            <Link className="products-link-anchor" onClick={() => navigate("/productlist")}>عرض الكل</Link>

          </div>
          <div class="home-rating">
            <div class="icons-stack"><i class="plusicon">+</i>
              <img src={rateproduct} alt="" class="img-1" />
              <img src={rateproduct} alt="" class="img-2" />
              <img src={rateproduct} alt="" class="img-3" />
            </div>
            <div class="rate-box-text"><span class="ratemaintext">+ 4.9 تقييم</span>
              <p class="rate-sub mb-0">ثقة أكثر من 2000 عميل</p></div></div>
        </div>
      </div>

      <Categories />

      {/* ===== FEATURED OFFERS ===== */}
      <div className="container">
        <div className="homeheader d-flex justify-content-between mb-2">
          {/* <h3 className="fw-bold">{("featuredOffers")}</h3> */}
          <h3 className="fw-bold"> عروض طوق نجاة</h3>

          <span className="home-view-btn" onClick={() => navigate("/productlist?section=featured")} style={{ cursor: "pointer" }}>رؤية المزيد</span>
        </div>
        <div className="row">
          {featuredProducts.map((item) => (
            <div className="col-md-3 col-sm-6 mb-4" key={item.id}>
              <div className="product-card">
                <div style={{ cursor: "pointer" }} onClick={() => {
  const token = localStorage.getItem("token");

  // if (!token) {
  //   navigate("/login", {
  //     state: { from: `/advertisementdetails/${item.id}` }
  //   });
  //   return;
  // }

  navigate(`/advertisementdetails/${item.id}`);
}}>
                  <div style={imgWrapStyle}>
                    {/* Mark if isFavorite (Solid Red/Orange Heart) */}
                    <div
                      className={`fav-btn ${item.isFavorite ? "active" : ""}`}
                      onClick={(e) => toggleFavorite(e, item.id, "featured")}
                    >
                      {item.isFavorite ? "❤" : "♡"}
                    </div>
                    {/* <img src={item.images?.[0] || "/placeholder.png"}
                     style={imgStyle} /> */}
                    {/* {item.images?.[0] ? (
                      <img
                        src={`${BaseUrl}${item.images[0]}`}
                        alt={item.name}
                        style={imgStyle}
                        onError={(e) => {
                          e.target.style.display = "none";
                          e.target.nextSibling.style.display = "flex";
                        }}
                      />

                    ) : null} */}
                    <img
  src={
    item.images?.[0]
      ? `${BaseUrl}${item.images[0]}`
      : placeholder
  }
  alt={item.name}
  style={imgStyle}
  onError={(e) => {
    e.target.src = placeholder;
  }}
/>


                    <div className="image-error mx-5 mt-4">
                      <div className="error-box ">
                        {/* <span className="error-icon">🖼️</span> */}
                        <MdBrokenImage className="error-icon mx-5 px-1" />
                        <div className="px-2">
                          <span className="loadingerror  "> خطأ أثناء التحميل</span>

                        </div>
                      </div>
                    </div>


                  </div>
                  <h6 className="mt-3">{item.name}</h6>

                  <p className="product-desc">
                    {item.description?.split(" ").slice(0, 3).join(" ")}....

                  </p>

                  <p className="price">
                    {(item.priceAfterDiscount > 0 ? item.priceAfterDiscount : item.price)}{" "}
                    {item.currency_type}

                  </p>

                </div>
                {/* <button className="addcart text-white border-0 pt-2 pb-2" onClick={(e) => { e.stopPropagation(); addToCart(item.id); }}>
                  أضف الى السلة
                </button> */}
{/* 
                <button
className={`addcart text-white border-0  pt-2 pb-2 ${cartItems.includes(item.id) ? "cart-disabled" : ""}`}
disabled={cartItems.includes(item.id)}
onClick={(e) => {
  e.stopPropagation();
  addToCart(item.id);
}}
>
{cartItems.includes(item.id) ? "تمت الإضافة" : "أضف الى السلة"}
</button> */}
{/* <button
  className={`addcart text-white border-0 pt-2 pb-2 
    ${outOfStock.includes(item.id) ? "cart-disabled" : ""}`}

  disabled={outOfStock.includes(item.id)}

  onClick={(e) => {
    e.stopPropagation();
    addToCart(item.id);
  }}
>
  {outOfStock.includes(item.id)
    ? "غير متوفر"
    : "أضف الى السلة"}
</button> */}
<button
  className={`addcart text-white border-0 pt-2 pb-2 mb-3 ${
    outOfStock.includes(item.id) ? "cart-disabled" : ""
  }`}
  disabled={outOfStock.includes(item.id)}
  onClick={(e) => {
    e.stopPropagation();
    addToCart(item.id);
  }}
>
  {!checkedStock
    ? "..."
    : item.quantity === 0 || outOfStock.includes(item.id)
    ? "غير متوفر حالياً"
    : "أضف الى السلة"}
</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== SUGGESTIONS ===== */}
      <div className="container mt-5">
        <div className="d-flex justify-content-between">
          <h3 className="mb-1 fw-bold">الإقتراحات</h3>
          <span className="home-view-btn"
           onClick={() => navigate("/productlist?section=suggestion")} style={{ cursor: "pointer" }}>رؤية المزيد</span>
        </div>
        <div className="row">
          {products.map((item) => (
            <div className="col-md-3 col-sm-6 mb-4" key={item.id}>
              <div className="product-card">
                <div style={{ cursor: "pointer" }}
                onClick={() => {
  const token = localStorage.getItem("token");

  // if (!token) {
  //   navigate("/login", {
  //     state: { from: `/advertisementdetails/${item.id}` }
  //   });
  //   return;
  // }

  navigate(`/advertisementdetails/${item.id}`);
}}>
                  <div style={imgWrapStyle}>
                    <div
                      className={`fav-btn ${item.isFavorite ? "active" : ""}`}
                      onClick={(e) => toggleFavorite(e, item.id, "products")}
                    >
                      {item.isFavorite ? "❤" : "♡"}
                    </div>
                    {/* <img src={item.images?.[0] || "/placeholder.png"} style={imgStyle} /> */}
                 <img
  src={
    item.images?.[0]
      ? `${BaseUrl}${item.images[0]}`
      : placeholder
  }
  alt={item.name}
  style={imgStyle}
  onError={(e) => {
    e.target.src = placeholder;
  }}
/>

                  </div>
                  <h6 className="mt-3 fw-bold pt-1">{item.name}</h6>

                  <p className="product-desc pb-1">
                    {item.description?.split(" ").slice(0, 3).join(" ")}....
                  </p>
                  <p className="price pb-2">
                    {(item.priceAfterDiscount > 0 ? item.priceAfterDiscount : item.price)}{" "}
                    {item.currency_type}
                  </p>

                </div>
                {/* <button className="addcart text-white border-0 pt-2 pb-2 mb-3" onClick={(e) => { e.stopPropagation(); addToCart(item.id); }}>
                  أضف الى السلة
                </button> */}
<button
  className={`addcart text-white border-0 pt-2 pb-2 mb-3 ${
    outOfStock.includes(item.id) ? "cart-disabled" : ""
  }`}
  disabled={outOfStock.includes(item.id)}
  onClick={(e) => {
    e.stopPropagation();
    addToCart(item.id);
  }}
>
  {!checkedStock
    ? "..."
    : item.quantity === 0 || outOfStock.includes(item.id)
    ? "غير متوفر حالياً"
    : "أضف الى السلة"}
</button>
              </div>

            </div>
          ))}
        </div>

      </div>

      <SuccessPartners />
    </div>
  );
}