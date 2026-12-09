import { POLICY } from "@/lib/policy";

const c = POLICY.charge;
const t = POLICY.deliveryTime;

export const legalText = {
  bn: {
    privacy: {
      title: "গোপনীয়তা নীতি",
      updated: `সর্বশেষ হালনাগাদ: ${POLICY.updated.bn}`,
      intro: "আপনার তথ্য আমরা কীভাবে নিই, ব্যবহার করি ও সুরক্ষিত রাখি, তা এখানে বলা হলো।",
      sections: [
        {
          h: "১. আমরা কোন তথ্য সংগ্রহ করি",
          list: [
            "নাম, ইমেইল ও মোবাইল নম্বর (অ্যাকাউন্ট খোলার সময়)",
            "ডেলিভারির ঠিকানা ও অর্ডারের তথ্য",
            "bKash/Nagad-এ পেমেন্ট করলে TrxID ও যে নম্বর থেকে টাকা পাঠিয়েছেন সেটি",
            "পাসওয়ার্ড, শুধু এনক্রিপ্ট (হ্যাশ) করা অবস্থায়। আমরা আপনার আসল পাসওয়ার্ড দেখতে পাই না",
          ],
          body: ["ডেবিট বা ক্রেডিট কার্ডের তথ্য আমরা সংগ্রহ বা সংরক্ষণ করি না।"],
        },
        {
          h: "২. কেন ব্যবহার করি",
          list: [
            "অর্ডার প্রক্রিয়া ও ডেলিভারি",
            "পেমেন্ট যাচাই",
            "অর্ডার নিয়ে আপনার সাথে যোগাযোগ",
            "সাইট নিরাপদ রাখা এবং ভুয়া অর্ডার বা অপব্যবহার ঠেকানো",
          ],
        },
        {
          h: "৩. কুকি ও ব্রাউজারে সংরক্ষণ",
          body: [
            "লগইন থাকার জন্য একটি সুরক্ষিত কুকি ব্যবহার হয়, যা ৭ দিন পর্যন্ত থাকে। আপনার কার্টের পণ্য আপনার নিজের ব্রাউজারে সংরক্ষিত থাকে। বিজ্ঞাপনের জন্য কোনো ট্র্যাকিং কুকি আমরা ব্যবহার করি না।",
          ],
        },
        {
          h: "৪. তথ্য কার সাথে ভাগ হয়",
          body: [
            "আমরা আপনার তথ্য বিক্রি করি না। ডেলিভারির জন্য প্রয়োজন হলে কুরিয়ার সেবার সাথে আপনার নাম, ফোন ও ঠিকানা ভাগ করা হতে পারে। আইনের প্রয়োজনে সরকারি কর্তৃপক্ষকেও তথ্য দিতে হতে পারে।",
          ],
        },
        {
          h: "৫. তথ্য কোথায় থাকে ও নিরাপত্তা",
          body: [
            "আপনার তথ্য একটি ক্লাউড ডাটাবেস সেবায় সংরক্ষিত থাকে, যার সার্ভার বাংলাদেশের বাইরে হতে পারে। সংযোগ এনক্রিপ্টেড, আর শুধু অনুমোদিত অ্যাডমিন অর্ডারের তথ্য দেখতে পারেন। তবে ইন্টারনেটে কোনো ব্যবস্থাই শতভাগ নিরাপদ নয়।",
          ],
        },
        {
          h: "৬. আপনার অধিকার",
          body: [
            "আপনি আপনার তথ্য দেখতে, ঠিক করতে বা মুছে ফেলার অনুরোধ জানাতে পারেন। এজন্য যোগাযোগ পেজের মাধ্যমে আমাদের জানান। আইনি বা হিসাবের প্রয়োজনে কিছু তথ্য (যেমন অর্ডারের রেকর্ড) আমাদের রাখতে হতে পারে।",
          ],
        },
        {
          h: "৭. নীতির পরিবর্তন",
          body: ["এই নীতি সময়ে সময়ে বদলাতে পারে। বদলালে এই পেজে নতুন তারিখ দেওয়া হবে।"],
        },
      ],
    },
    terms: {
      title: "শর্তাবলী",
      updated: `সর্বশেষ হালনাগাদ: ${POLICY.updated.bn}`,
      intro: "StyleBD সাইট ব্যবহার করে বা অর্ডার দিয়ে আপনি নিচের শর্তগুলো মেনে নিচ্ছেন।",
      sections: [
        {
          h: "১. অর্ডার ও দাম",
          body: [
            "সব দাম বাংলাদেশি টাকায়। ভুল দাম বা স্টকের ভুলের কারণে আমরা অর্ডার বাতিল করার অধিকার রাখি। সেক্ষেত্রে আপনাকে জানানো হবে এবং পরিশোধিত টাকা (থাকলে) ফেরত দেওয়া হবে।",
          ],
        },
        {
          h: "২. পেমেন্ট",
          list: [
            "ক্যাশ অন ডেলিভারি: পণ্য হাতে পেয়ে টাকা দিতে হবে।",
            "bKash/Nagad: আমাদের নম্বরে Send Money করে সঠিক TrxID ও আপনার নম্বর দিতে হবে। আমরা TrxID মিলিয়ে দেখার পর অর্ডার নিশ্চিত করি।",
            "ভুল বা ভুয়া TrxID দিলে, অথবা কম টাকা পাঠালে অর্ডার বাতিল হতে পারে।",
            "পেমেন্ট নিশ্চিত না হওয়া পর্যন্ত অর্ডার প্রক্রিয়া শুরু নাও হতে পারে।",
          ],
        },
        {
          h: "৩. ডেলিভারি",
          body: [
            `ডেলিভারি চার্জ: ঢাকার ভেতরে ৳${c.dhaka}, ঢাকার বাইরে ৳${c.outside}। আনুমানিক সময়: ঢাকার ভেতরে ${t.dhaka.bn}, ঢাকার বাইরে ${t.outside.bn}। ঠিকানা বা ফোন নম্বর ভুল হলে ডেলিভারিতে দেরি হতে পারে।`,
          ],
        },
        {
          h: "৪. রিটার্ন ও এক্সচেঞ্জ",
          list: [
            `পণ্য পাওয়ার ${POLICY.returnDays} দিনের মধ্যে আমাদের জানাতে হবে।`,
            "পণ্য অব্যবহৃত এবং ট্যাগ ও প্যাকেজিংসহ থাকতে হবে।",
            "ভুল পণ্য বা ত্রুটিপূর্ণ পণ্য এলে আমরা বদলে দেব বা টাকা ফেরত দেব।",
            "ফেরতের ডেলিভারি খরচ কে বহন করবে তা কারণ অনুযায়ী আমরা আপনাকে জানাব।",
          ],
        },
        {
          h: "৫. অর্ডার বাতিল",
          body: [
            "পণ্য পাঠানোর আগে অর্ডার নম্বর দিয়ে জানালে বাতিল করা যাবে। পাঠানো হয়ে গেলে বাতিল সম্ভব নাও হতে পারে।",
          ],
        },
        {
          h: "৬. অ্যাকাউন্ট",
          body: [
            "সঠিক তথ্য দিয়ে অ্যাকাউন্ট খুলতে হবে এবং পাসওয়ার্ড গোপন রাখতে হবে। সাইটের অপব্যবহার হলে অ্যাকাউন্ট বন্ধ করার অধিকার আমরা রাখি।",
          ],
        },
        {
          h: "৭. দায়সীমা",
          body: [
            "আইন যতটা অনুমতি দেয়, কোনো অর্ডারের ক্ষেত্রে আমাদের দায় ওই অর্ডারের মূল্যের বেশি হবে না।",
          ],
        },
        {
          h: "৮. শর্তের পরিবর্তন",
          body: ["এই শর্ত সময়ে সময়ে বদলাতে পারে। বদলালে এই পেজে নতুন তারিখ দেওয়া হবে।"],
        },
        {
          h: "৯. প্রযোজ্য আইন",
          body: ["এই শর্তাবলী বাংলাদেশের প্রচলিত আইন অনুযায়ী পরিচালিত হবে।"],
        },
      ],
    },
  },
  en: {
    privacy: {
      title: "Privacy Policy",
      updated: `Last updated: ${POLICY.updated.en}`,
      intro: "This explains how we collect, use and protect your information.",
      sections: [
        {
          h: "1. What information we collect",
          list: [
            "Name, email and mobile number (when you create an account)",
            "Delivery address and order details",
            "For bKash/Nagad payments, the TrxID and the number you sent money from",
            "Your password, only in encrypted (hashed) form. We cannot see your actual password",
          ],
          body: ["We do not collect or store debit or credit card details."],
        },
        {
          h: "2. Why we use it",
          list: [
            "To process and deliver orders",
            "To verify payments",
            "To contact you about your order",
            "To keep the site secure and prevent fake orders or abuse",
          ],
        },
        {
          h: "3. Cookies and browser storage",
          body: [
            "A secure cookie keeps you logged in for up to 7 days. Your cart items are stored in your own browser. We do not use tracking cookies for advertising.",
          ],
        },
        {
          h: "4. Who we share it with",
          body: [
            "We do not sell your information. If needed for delivery, your name, phone and address may be shared with a courier service. We may also have to share information with authorities where the law requires.",
          ],
        },
        {
          h: "5. Where it is stored and security",
          body: [
            "Your information is stored with a cloud database service whose servers may be outside Bangladesh. Connections are encrypted and only authorized admins can see order details. However, no system on the internet is 100% secure.",
          ],
        },
        {
          h: "6. Your rights",
          body: [
            "You can ask to see, correct or delete your information by contacting us through the Contact page. We may need to keep some information (such as order records) for legal or accounting reasons.",
          ],
        },
        {
          h: "7. Changes to this policy",
          body: ["This policy may change from time to time. If it does, the date on this page will be updated."],
        },
      ],
    },
    terms: {
      title: "Terms & Conditions",
      updated: `Last updated: ${POLICY.updated.en}`,
      intro: "By using the StyleBD site or placing an order you accept the terms below.",
      sections: [
        {
          h: "1. Orders and prices",
          body: [
            "All prices are in Bangladeshi Taka. We may cancel an order because of a wrong price or a stock error. In that case you will be informed and any amount paid will be refunded.",
          ],
        },
        {
          h: "2. Payment",
          list: [
            "Cash on delivery: pay when you receive the order.",
            "bKash/Nagad: send money to our number and enter the correct TrxID and your number. We confirm the order after verifying the TrxID.",
            "An order may be cancelled if the TrxID is wrong or fake, or if the amount sent is too low.",
            "Order processing may not start until payment is confirmed.",
          ],
        },
        {
          h: "3. Delivery",
          body: [
            `Delivery charge: ৳${c.dhaka} inside Dhaka, ৳${c.outside} outside Dhaka. Estimated time: ${t.dhaka.en} inside Dhaka, ${t.outside.en} outside Dhaka. A wrong address or phone number may delay delivery.`,
          ],
        },
        {
          h: "4. Returns and exchanges",
          list: [
            `You must tell us within ${POLICY.returnDays} days of receiving the product.`,
            "The product must be unused and have its tags and packaging.",
            "If you receive a wrong or defective product we will replace it or refund you.",
            "We will tell you who bears the return delivery cost depending on the reason.",
          ],
        },
        {
          h: "5. Order cancellation",
          body: [
            "Orders can be cancelled if you tell us with the order number before shipping. Once shipped, cancellation may not be possible.",
          ],
        },
        {
          h: "6. Accounts",
          body: [
            "You must open an account with correct information and keep your password secret. We may close accounts that misuse the site.",
          ],
        },
        {
          h: "7. Limitation of liability",
          body: [
            "To the extent the law allows, our liability for any order will not exceed the value of that order.",
          ],
        },
        {
          h: "8. Changes to the terms",
          body: ["These terms may change from time to time. If they do, the date on this page will be updated."],
        },
        {
          h: "9. Governing law",
          body: ["These terms are governed by the prevailing laws of Bangladesh."],
        },
      ],
    },
  },
};
