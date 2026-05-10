import React, { useMemo, useState } from "react";
import "./SellerBankAccount.css";
import axios from "axios";
import SellerServicesUrl from "../../SellerServicesUrl";
import Select from "react-select";
import countryList from "react-select-country-list";
import { BaseUrl } from "../../App";

export default function SellerBankAccount() {
  const [beneficiaryType, setBeneficiaryType] = useState("individual");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const beneficiaryOptions = [
    { value: "individual", label: "فرد" },
    { value: "company", label: "شركة" },
  ];

  const [bankName, setBankName] = useState("");
  const [bankImage, setBankImage] = useState(null);
  const [iban, setIban] = useState("");
  const [swiftCode, setSwiftCode] = useState("");
  const [accountHolder, setAccountHolder] = useState("");
  const [mobile, setMobile] = useState("");
  const [country, setCountry] = useState(null);
  const [isSwift, setIsSwift] = useState(false);
  const [errors, setErrors] = useState({});

  // ================= COUNTRY =================
  const countryOptions = useMemo(() => {
    const list = countryList().getData();
    const dn = new Intl.DisplayNames(["ar"], { type: "region" });

    return list
      .map((c) => ({
        value: c.value,
        label: dn.of(c.value) || c.label,
      }))
      .sort((a, b) => a.label.localeCompare(b.label, "ar"));
  }, []);

  // ================= VALIDATION =================
  const validate = () => {
    let newErrors = {};

    if (!country) {
      newErrors.country = "الدولة مطلوبة";
    }

    if (!bankName.trim()) {
      newErrors.bankName = "اسم البنك مطلوب";
    } else if (bankName.trim().length < 3) {
      newErrors.bankName = "اسم البنك يجب أن يكون ٣ أحرف على الأقل";
    } else if (/\d/.test(bankName)) {
      newErrors.bankName = "اسم البنك لا يجب أن يحتوي على أرقام";
    }

    const ibanClean = iban.replace(/\s+/g, "");
    if (!ibanClean) {
      newErrors.iban = "رقم IBAN مطلوب";
    } else if (!/^SA\d{18,22}$/.test(ibanClean)) {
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

    if (isSwift && !swiftCode.trim()) {
      newErrors.swiftCode = "رمز SWIFT مطلوب عند تفعيل التحويل الدولي";
    }

    if (!bankImage) {
      newErrors.bankImage = "صورة إثبات الحساب مطلوبة";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const formData = new FormData();

      formData.append("country", country?.label || "");
      formData.append("beneficiary_type", beneficiaryType);
      formData.append("bank_name", bankName);
      formData.append("account_number", "54127841254634");
      formData.append("account_holder", accountHolder);
      formData.append("mobile", mobile);
      formData.append("swift", isSwift ? "1" : "0");
      formData.append("swift_code", swiftCode);

      if (bankImage) {
        formData.append("bank_image", bankImage);
      }

      const response = await axios.post(
        `${BaseUrl}${SellerServicesUrl.SellerBank}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            Accept: "application/json",
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log(response.data);
      setIsSubmitted(true);
    } catch (error) {
      console.log(error.response?.data);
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
              onChange={(value) => {
                setCountry(value);
                setErrors((prev) => ({ ...prev, country: "" }));
              }}
              placeholder="اختر الدولة"
              isSearchable
            />
            {errors.country && <small className="error-text">{errors.country}</small>}
          </div>

          {/* نوع المستفيد */}
          <div className="bank-input">
            <label className="pb-2">نوع المستفيد</label>
            <Select
              options={beneficiaryOptions}
              value={beneficiaryOptions.find((opt) => opt.value === beneficiaryType)}
              onChange={(option) => setBeneficiaryType(option.value)}
              isSearchable={false}
            />
          </div>

          {/* اسم البنك */}
          <div className="bank-input">
            <label className="pb-2">اسم البنك</label>
            <input
              type="text"
              placeholder="ادخل اسم البنك"
              value={bankName}
              onChange={(e) => {
                setBankName(e.target.value);
                setErrors((prev) => ({ ...prev, bankName: "" }));
              }}
            />
            {errors.bankName && <small className="error-text">{errors.bankName}</small>}
          </div>

          {/* اسم صاحب الحساب */}
          <div className="bank-input">
            <label className="pb-2">اسم صاحب الحساب</label>
            <input
              type="text"
              placeholder="ادخل الاسم الكامل كما هو مسجل في البنك"
              value={accountHolder}
              onChange={(e) => {
                setAccountHolder(e.target.value);
                setErrors((prev) => ({ ...prev, accountHolder: "" }));
              }}
            />
            {errors.accountHolder && <small className="error-text">{errors.accountHolder}</small>}
          </div>

          {/* SWIFT */}
          <div className="bank-input">
            <div className="swift-row">
              <span className="swift-text">تحويل دولي (يتطلب SWIFT)</span>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={isSwift}
                  onChange={() => {
                    setIsSwift(!isSwift);
                    setErrors((prev) => ({ ...prev, swiftCode: "" }));
                  }}
                />
                <span className="slider"></span>
              </label>
            </div>
            {errors.swiftCode && <small className="error-text">{errors.swiftCode}</small>}
          </div>

          {/* SWIFT / BIC */}
          {isSwift && (
            <div className="bank-input">
              <label className="pb-2">SWIFT / BIC</label>
              <input
                type="text"
                placeholder="مثال: NCBKSAJE"
                value={swiftCode}
                onChange={(e) => {
                  setSwiftCode(e.target.value);
                  setErrors((prev) => ({ ...prev, swiftCode: "" }));
                }}
              />
            </div>
          )}

          {/* IBAN */}
          <div className="bank-input">
            <label className="pb-2">رقم (IBAN)</label>
            <input
              type="text"
              placeholder="SA000000000000000000"
              value={iban}
              onChange={(e) => {
                setIban(e.target.value.toUpperCase());
                setErrors((prev) => ({ ...prev, iban: "" }));
              }}
            />
            {errors.iban && <small className="error-text">{errors.iban}</small>}
          </div>

          {/* رقم الجوال */}
          <div className="bank-input">
            <label className="pb-2">رقم الجوال المرتبط بالحساب</label>
            <input
              type="text"
              placeholder="ادخل رقم الجوال"
              value={mobile}
              onChange={(e) => {
                setMobile(e.target.value);
                setErrors((prev) => ({ ...prev, mobile: "" }));
              }}
            />
            {errors.mobile && <small className="error-text">{errors.mobile}</small>}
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
                    setErrors((prev) => ({ ...prev, bankImage: "" }));
                  }
                }}
              />
              <div className="upload-text">
                {bankImage ? bankImage.name : "اضغط هنا لرفع صورة كشف الحساب"}
              </div>
            </label>
            {errors.bankImage && <small className="error-text">{errors.bankImage}</small>}
          </div>

          {/* زر الإرسال */}
          <button className={`submit-btn ${isSubmitted ? "submitted-btn" : ""}`} type="submit">
            {isSubmitted ? "قيد المراجعة" : "إرسال للمراجعة"}
          </button>

          <p className="note-text">
            ملاحظة: سيتم تفعيل السحب/المدفوعات بعد ربط بوابة الدفع. حالياً يتم جمع البيانات للمراجعة فقط.
          </p>
        </form>
      </div>
    </div>
  );
}
