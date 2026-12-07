// বাংলা অঙ্ক ইংরেজি করে, স্পেস/হাইফেন/+880 সরিয়ে ফোন নম্বর ঠিক করা
export function cleanPhone(v) {
  return v
    .replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d))
    .replace(/[\s-]/g, "")
    .replace(/^\+?880/, "0");
}

export const isPhone = (v) => /^01[3-9]\d{8}$/.test(v);
export const isEmail = (v) => v.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
