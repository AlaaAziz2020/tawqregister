import React, { useMemo, useState } from "react";
import "./SellerBankAccount.css";

import Select from "react-select";
import countryList from "react-select-country-list";

export default function SellerBankAccount() {

  // ================= STATES =================
  const [beneficiaryType, setBeneficiaryType] = useState("individual"); 
  const beneficiaryOptions = [
  { value: "individual", label: "فرد" },
  { value: "company", label: "شركة" },
];
  const [bankName, setBankName] = useState("");
  const [bankImage, setBankImage] = useState(null);
  const [iban, setIban] = useState("");
  const [accountHolder, setAccountHolder] = useState("");
  const [mobile, setMobile] = useState("");
  const [country, setCountry] = useState(null);
  const [errors, setErrors] = useState({});

  // const countryOptions = useMemo(() => countryList().getData(), []);
  const countryOptions = useMemo(() => {
  const list = countryList().getData(); // [{ value:"SA", label:"Saudi Arabia" }, ...]
  const dn = new Intl.DisplayNames(["ar"], { type: "region" });

  return list
    .map((c) => ({
      value: c.value,
      label: dn.of(c.value) || c.label, // اسم عربي
    }))
    .sort((a, b) => a.label.localeCompare(b.label, "ar"));
}, []);


  // ================= VALIDATION =================
  const validate = () => {
    let newErrors = {};

    // if (!country) {
    //   newErrors.country = "الدولة مطلوبة";
    // }

    if (!bankName.trim()) {
      newErrors.bankName = "اسم البنك مطلوب";
    } else if (bankName.trim().length < 3) {
      newErrors.bankName = "اسم البنك لازم يكون 3 حروف على الأقل";
    } else if (/\d/.test(bankName)) {
      newErrors.bankName = "اسم البنك مينفعش يحتوي أرقام";
    }

    const ibanClean = iban.replace(/\s+/g, "");
    if (!ibanClean) {
      newErrors.iban = "رقم IBAN مطلوب";
    } else if (!/^([A-Z]{2}\d{2}[A-Z0-9]{11,30})$/.test(ibanClean.toUpperCase())) {
      newErrors.iban = "رقم IBAN غير صحيح";
    }

    if (!accountHolder.trim()) {
      newErrors.accountHolder = "اسم صاحب الحساب مطلوب";
    } else if (accountHolder.trim().split(" ").length < 2) {
      newErrors.accountHolder = "اكتب الاسم كامل (اسمين على الأقل)";
    }

    const phoneDigits = mobile.replace(/\D/g, "");
    if (!phoneDigits) {
      newErrors.mobile = "رقم الجوال مطلوب";
    } else if (phoneDigits.length < 8 || phoneDigits.length > 15) {
      newErrors.mobile = "رقم الجوال غير صحيح";
    }

    if (!bankImage) {
      newErrors.bankImage = "صورة إثبات الحساب مطلوبة";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ================= SUBMIT =================
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      console.log("DATA READY:", {
        countryCode: country?.value,
        countryName: country?.label,
        bankName,
        iban,
        accountHolder,
        mobile,
        bankImageName: bankImage?.name
      });
    }
  };

  return (
    <div className="profile-wrapper banckaccount container">
      <div className="bank-content mb-3">
        <h1 className="text-center pt-4 pb-3">الحساب البنكي</h1>

        <form onSubmit={handleSubmit}>


          {/* الدولة */}
          <div className="bank-input">
            <label className="pb-2">الدولة</label>
        <Select
  options={countryOptions}
  value={country}
  onChange={(value) => setCountry(value)}
  placeholder="اختر الدولة"
  isSearchable
  styles={{
    control: (base, state) => ({
      ...base,
      minHeight: "45px",
      borderRadius: "8px",
      border: state.isFocused ? "1px solid #000" : "1px solid #ccc",
      boxShadow: "none",
      direction: "rtl",
      fontSize: "14px",
    }),
    valueContainer: (base) => ({
      ...base,
      padding: "0 10px",
    }),
    input: (base) => ({
      ...base,
      margin: 0,
      padding: 0,
      textAlign: "right",
    }),
    placeholder: (base) => ({
      ...base,
      textAlign: "right",
      color: "#888",
    }),
    singleValue: (base) => ({
      ...base,
      textAlign: "right",
    }),
    menu: (base) => ({
      ...base,
      direction: "rtl",
      textAlign: "right",
    }),
  }}
/>
            {errors.country && (
              <small className="error-text">{errors.country}</small>
            )}
          </div>
{/* نوع المستفيد */}
<div className="bank-input">
  <label className="pb-2">نوع المستفيد</label>

 <Select
  options={beneficiaryOptions}
  value={beneficiaryOptions.find(
    (opt) => opt.value === beneficiaryType
  )}
  onChange={(option) => setBeneficiaryType(option.value)}
  placeholder="اختر نوع المستفيد"
  isSearchable={false}
  styles={{
    control: (base, state) => ({
      ...base,
      height: "9vh",
      minHeight: "9vh",
      borderRadius: "10px",
      border: state.isFocused
        ? "1px solid #1D3A77"
        : "1px solid #E9E9E9",
      boxShadow: "none",
      direction: "rtl",
      fontSize: "16px",
    }),
    valueContainer: (base) => ({
      ...base,
      height: "9vh",
      padding: "0 14px",
    }),
    indicatorsContainer: (base) => ({
      ...base,
      height: "9vh",
    }),
    placeholder: (base) => ({
      ...base,
      textAlign: "right",
      color: "#999",
    }),
    singleValue: (base) => ({
      ...base,
      textAlign: "right",
    }),
    menu: (base) => ({
      ...base,
      direction: "rtl",
      textAlign: "right",
    }),
  }}
/>
</div>

          {/* اسم البنك */}
          <div className="bank-input">
            <label className="pb-2">اسم البنك</label>
            <input
              type="text"
              placeholder="ادخل اسم البنك"
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
            />
            {errors.bankName && (
              <small className="error-text">{errors.bankName}</small>
            )}
          </div>

          {/* IBAN */}
          <div className="bank-input">
            <label className="pb-2">رقم (IBAN)</label>
            <input
              type="text"
              placeholder="SA000000000000000000"
              value={iban}
              onChange={(e) => setIban(e.target.value.toUpperCase())}
            />
            {errors.iban && (
              <small className="error-text">{errors.iban}</small>
            )}
          </div>

          {/* اسم صاحب الحساب */}
          <div className="bank-input">
            <label className="pb-2">اسم صاحب الحساب</label>
            <input
              type="text"
              placeholder="ادخل الاسم الكامل كما هو مسجل في البنك"
              value={accountHolder}
              onChange={(e) => setAccountHolder(e.target.value)}
            />
            {errors.accountHolder && (
              <small className="error-text">{errors.accountHolder}</small>
            )}
          </div>

          {/* رقم الجوال */}
          <div className="bank-input">
            <label className="pb-2">رقم الجوال</label>
            <input
              type="text"
              placeholder="ادخل رقم الجوال"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
            {errors.mobile && (
              <small className="error-text">{errors.mobile}</small>
            )}
          </div>

          {/* رفع صورة */}
          <div className="bank-input">
            <label className="pb-2">إثبات ملكية الحساب البنكي</label>

            <label className="upload-input-bank">
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => {
                  if (e.target.files[0]) {
                    setBankImage(e.target.files[0]);
                  }
                }}
              />
              <div className="upload-text">
                {bankImage
                  ? bankImage.name
                  : "اضغط هنا لرفع صورة كشف الحساب"}
              </div>
            </label>

            {errors.bankImage && (
              <small className="error-text">{errors.bankImage}</small>
            )}
          </div>

          <button className="submit-btn" type="submit">
            إرسال للمراجعة
          </button>

        </form>
      </div>
    </div>
  );
}