// src/utils/dateFormatter.js
/**
 * تبدیل تاریخ میلادی به شمسی
 * الگوریتم دقیق تبدیل تاریخ
 */
export const gregorianToJalali = (gy, gm, gd) => {
  const gDaysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const jDaysInMonth = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 29];

  // محاسبه روزهای جولین
  let gy2 = gm > 2 ? gy + 1 : gy;
  let days =
    355666 +
    365 * gy +
    Math.floor((gy2 + 3) / 4) -
    Math.floor((gy2 + 99) / 100) +
    Math.floor((gy2 + 399) / 400) +
    gd;

  // اضافه کردن روزهای ماه‌های قبل
  for (let i = 0; i < gm - 1; ++i) {
    days += gDaysInMonth[i];
  }

  // محاسبه سال شمسی
  let jy = -1595 + 33 * Math.floor(days / 12053);
  days %= 12053;
  jy += 4 * Math.floor(days / 1461);
  days %= 1461;

  if (days > 365) {
    jy += Math.floor((days - 1) / 365);
    days = (days - 1) % 365;
  }

  // محاسبه ماه و روز شمسی
  let jm, jd;
  if (days < 186) {
    jm = 1 + Math.floor(days / 31);
    jd = 1 + (days % 31);
  } else {
    jm = 7 + Math.floor((days - 186) / 30);
    jd = 1 + ((days - 186) % 30);
  }

  return [jy, jm, jd];
};

/**
 * تبدیل اعداد انگلیسی به فارسی
 */
export const toPersianDigits = (num) => {
  if (num === null || num === undefined) return "";
  return num.toString().replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
};

/**
 * فرمت کردن تاریخ به شمسی
 * @param {string|Date} dateInput - تاریخ ورودی
 * @param {string} format - فرمت خروجی
 * @returns {string} تاریخ فرمت شده
 */
export const formatToPersianDate = (dateInput, format = "YYYY/MM/DD") => {
  if (!dateInput) return "بدون تاریخ";

  try {
    const date = new Date(dateInput);
    if (isNaN(date.getTime())) {
      // اگر تاریخ معتبر نیست، قسمت تاریخ را از رشته استخراج کن
      if (typeof dateInput === "string") {
        const datePart = dateInput.split("T")[0];
        return datePart || dateInput;
      }
      return "تاریخ نامعتبر";
    }

    // تاریخ میلادی
    const gYear = date.getFullYear();
    const gMonth = date.getMonth() + 1;
    const gDay = date.getDate();

    // تبدیل به شمسی
    const [jYear, jMonth, jDay] = gregorianToJalali(gYear, gMonth, gDay);

    // فرمت‌های مختلف
    switch (format) {
      case "YYYY/MM/DD":
        return `${jYear}/${String(jMonth).padStart(2, "0")}/${String(jDay).padStart(2, "0")}`;
      case "YYYY-MM-DD":
        return `${jYear}-${String(jMonth).padStart(2, "0")}-${String(jDay).padStart(2, "0")}`;
      case "jYYYY/jMM/jDD":
        return `${toPersianDigits(jYear)}/${toPersianDigits(String(jMonth).padStart(2, "0"))}/${toPersianDigits(String(jDay).padStart(2, "0"))}`;
      case "full":
        const months = [
          "فروردین",
          "اردیبهشت",
          "خرداد",
          "تیر",
          "مرداد",
          "شهریور",
          "مهر",
          "آبان",
          "آذر",
          "دی",
          "بهمن",
          "اسفند",
        ];
        return `${toPersianDigits(jDay)} ${months[jMonth - 1]} ${toPersianDigits(jYear)}`;
      case "relative":
        // تاریخ نسبی (مثلاً: ۲ روز پیش)
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        if (diffDays === 0) return "امروز";
        if (diffDays === 1) return "دیروز";
        if (diffDays < 7) return `${toPersianDigits(diffDays)} روز پیش`;
        return `${jYear}/${String(jMonth).padStart(2, "0")}/${String(jDay).padStart(2, "0")}`;
      default:
        return `${jYear}/${String(jMonth).padStart(2, "0")}/${String(jDay).padStart(2, "0")}`;
    }
  } catch (error) {
    console.error("Error formatting Persian date:", error);
    return "تاریخ نامعتبر";
  }
};

/**
 * فرمت کردن شماره موبایل
 * @param {string|number} mobile - شماره موبایل
 * @returns {string} شماره فرمت شده
 */
export const formatMobileNumber = (mobile) => {
  if (!mobile) return "بدون شماره";

  // حذف همه کاراکترهای غیرعددی
  const cleaned = mobile.toString().replace(/\D/g, "");

  // فرمت‌های مختلف شماره موبایل ایران
  if (cleaned.length === 11 && cleaned.startsWith("0")) {
    // فرمت: ۰۹۱۲ ۳۴۵ ۶۷۸۹
    const persianDigits = toPersianDigits(cleaned);
    return `${persianDigits.slice(0, 4)} ${persianDigits.slice(4, 7)} ${persianDigits.slice(7)}`;
  }

  if (cleaned.length === 10) {
    // فرمت: ۹۱۲ ۳۴۵ ۶۷۸۹
    const persianDigits = toPersianDigits(cleaned);
    return `${persianDigits.slice(0, 3)} ${persianDigits.slice(3, 6)} ${persianDigits.slice(6)}`;
  }

  // اگر فرمت خاصی نداشت، فقط اعداد را فارسی کن
  return toPersianDigits(cleaned);
};

/**
 * تبدیل تاریخ شمسی به میلادی (در صورت نیاز)
 */
export const jalaliToGregorian = (jy, jm, jd) => {
  const jDaysInMonth = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 29];

  jy += 1595;
  let days =
    -355668 +
    365 * jy +
    Math.floor(jy / 33) * 8 +
    Math.floor(((jy % 33) + 3) / 4);

  for (let i = 0; i < jm - 1; ++i) {
    days += jDaysInMonth[i];
  }

  days += jd;

  let gy = 400 * Math.floor(days / 146097);
  days %= 146097;

  if (days > 36524) {
    gy += 100 * Math.floor(--days / 36524);
    days %= 36524;
    if (days >= 365) days++;
  }

  gy += 4 * Math.floor(days / 1461);
  days %= 1461;

  if (days > 365) {
    gy += Math.floor((days - 1) / 365);
    days = (days - 1) % 365;
  }

  let gd = days + 1;
  const gDaysInMonth = [
    31,
    (gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0 ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];

  let gm;
  for (gm = 0; gm < 12; gm++) {
    let v = gDaysInMonth[gm];
    if (gd <= v) break;
    gd -= v;
  }

  return [gy, gm + 1, gd];
};
