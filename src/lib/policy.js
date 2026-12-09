import { DELIVERY } from "@/lib/config";

// আপনার ব্যবসার নিয়ম এখানে বদলান। প্রশ্নোত্তর, শর্তাবলী ও আমাদের সম্পর্কে পেজে একসাথে বদলে যাবে।
export const POLICY = {
  returnDays: 7, // কত দিনের মধ্যে রিটার্ন
  deliveryTime: {
    dhaka: { bn: "১–২ কর্মদিবস", en: "1-2 working days" },
    outside: { bn: "৩–৫ কর্মদিবস", en: "3-5 working days" },
  },
  charge: DELIVERY, // ডেলিভারি চার্জ src/lib/config.js থেকে আসে
  updated: { bn: "ডিসেম্বর ২০২৬", en: "December 2026" },
};
