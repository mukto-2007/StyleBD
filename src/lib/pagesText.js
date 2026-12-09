import { POLICY } from "@/lib/policy";

const c = POLICY.charge;
const t = POLICY.deliveryTime;

export const pagesText = {
  bn: {
    labels: {
      about: "আমাদের সম্পর্কে",
      contact: "যোগাযোগ",
      faq: "প্রশ্নোত্তর",
      privacy: "গোপনীয়তা নীতি",
      terms: "শর্তাবলী",
    },
    about: {
      title: "আমাদের সম্পর্কে",
      intro:
        "StyleBD ছেলে ও মেয়েদের আধুনিক পোশাক ও ফ্যাশন অ্যাকসেসরিজের একটি অনলাইন দোকান। আমাদের লক্ষ্য সবার নাগালে আধুনিক ফ্যাশন পৌঁছে দেওয়া।",
      sections: [
        {
          h: "আমরা কী বিক্রি করি",
          list: ["টি-শার্ট ও শার্ট", "প্যান্ট", "পাঞ্জাবি", "থ্রি-পিস", "ফ্যাশন অ্যাকসেসরিজ"],
        },
        {
          h: "কেন StyleBD",
          list: [
            "আধুনিক ও সাদামাটা ডিজাইন",
            "সারা বাংলাদেশে ডেলিভারি",
            "ক্যাশ অন ডেলিভারি এবং bKash ও Nagad-এ পেমেন্ট",
            `${POLICY.returnDays} দিনের মধ্যে রিটার্নের সুযোগ (শর্ত প্রযোজ্য)`,
            "বাংলা ও ইংরেজি দুই ভাষায় সাইট",
          ],
        },
        {
          h: "আমাদের লক্ষ্য",
          body: [
            "সাইটে যে পণ্য দেখানো হয়েছে ঠিক সেটাই আপনার কাছে পৌঁছে দেওয়া, আর কোনো সমস্যা হলে দ্রুত পাশে থাকা।",
          ],
        },
      ],
    },
    faq: {
      title: "প্রশ্নোত্তর",
      intro: "আমাদের কাছে সবচেয়ে বেশি আসা প্রশ্নগুলোর উত্তর।",
      items: [
        {
          q: "কীভাবে অর্ডার করব?",
          a: "পছন্দের পণ্য খুলে সাইজ ও রং বেছে \"কার্টে যোগ করুন\" বা \"এখনই কিনুন\" চাপুন। তারপর চেকআউটে নাম, ফোন ও ঠিকানা দিয়ে পেমেন্ট পদ্ধতি বেছে অর্ডার নিশ্চিত করুন। অ্যাকাউন্ট ছাড়াও অর্ডার করা যায়।",
        },
        {
          q: "কোন কোন পদ্ধতিতে পেমেন্ট করা যায়?",
          a: "ক্যাশ অন ডেলিভারি (পণ্য হাতে পেয়ে টাকা দেওয়া), অথবা bKash ও Nagad-এ Send Money।",
        },
        {
          q: "bKash/Nagad-এ কীভাবে টাকা পাঠাব?",
          a: "চেকআউটে bKash বা Nagad বাছলে আমাদের নম্বর ও পাঠানোর পরিমাণ দেখাবে। নিজের অ্যাপে Send Money (Payment নয়) করে ঠিক ওই পরিমাণ টাকা পাঠান। তারপর পাওয়া Transaction ID (TrxID) আর আপনার নম্বর অর্ডারে লিখে দিন। আমরা মিলিয়ে দেখে অর্ডার নিশ্চিত করব।",
        },
        {
          q: "ডেলিভারি চার্জ কত আর কতদিন লাগে?",
          a: `ঢাকার ভেতরে ৳${c.dhaka} (${t.dhaka.bn}), ঢাকার বাইরে ৳${c.outside} (${t.outside.bn})। সময় আনুমানিক, পরিস্থিতি অনুযায়ী কিছুটা বদলাতে পারে।`,
        },
        {
          q: "অর্ডারের অবস্থা কীভাবে দেখব?",
          a: "অ্যাকাউন্টে লগইন করে \"আমার অ্যাকাউন্ট\" পেজে আপনার অর্ডার ও তার অবস্থা দেখা যায়। অ্যাকাউন্ট ছাড়া অর্ডার করে থাকলে অর্ডার নম্বর দিয়ে আমাদের সাথে যোগাযোগ করুন।",
        },
        {
          q: "সাইজ মেলেনি বা পণ্যে সমস্যা থাকলে কী করব?",
          a: `পণ্য পাওয়ার ${POLICY.returnDays} দিনের মধ্যে আমাদের জানান। শর্ত ও প্রক্রিয়ার বিস্তারিত শর্তাবলী পেজে আছে।`,
        },
        {
          q: "অর্ডার বাতিল করতে চাইলে?",
          a: "পণ্য পাঠানোর আগে যত তাড়াতাড়ি সম্ভব অর্ডার নম্বর দিয়ে আমাদের জানান। পাঠানো হয়ে গেলে বাতিল নাও করা যেতে পারে।",
        },
        {
          q: "আমাদের সাথে কীভাবে যোগাযোগ করব?",
          a: "যোগাযোগ পেজে ফোন, ইমেইল, WhatsApp ও Messenger-এর তথ্য আছে।",
        },
      ],
    },
  },
  en: {
    labels: {
      about: "About Us",
      contact: "Contact",
      faq: "FAQ",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
    },
    about: {
      title: "About Us",
      intro:
        "StyleBD is an online store for modern clothing and fashion accessories for men and women. Our aim is to bring modern fashion within everyone's reach.",
      sections: [
        {
          h: "What we sell",
          list: ["T-shirts and shirts", "Pants", "Panjabi", "Three-piece sets", "Fashion accessories"],
        },
        {
          h: "Why StyleBD",
          list: [
            "Modern, minimal designs",
            "Delivery all over Bangladesh",
            "Cash on delivery, plus payment via bKash and Nagad",
            `Returns within ${POLICY.returnDays} days (conditions apply)`,
            "Site available in Bangla and English",
          ],
        },
        {
          h: "Our aim",
          body: [
            "To deliver exactly the product shown on the site, and to stand by you quickly if anything goes wrong.",
          ],
        },
      ],
    },
    faq: {
      title: "FAQ",
      intro: "Answers to the questions we get most often.",
      items: [
        {
          q: "How do I place an order?",
          a: "Open a product, choose size and color, then tap \"Add to Cart\" or \"Buy Now\". At checkout enter your name, phone and address, choose a payment method and confirm. You can order without an account.",
        },
        {
          q: "Which payment methods are available?",
          a: "Cash on delivery (pay when you receive the order), or Send Money via bKash and Nagad.",
        },
        {
          q: "How do I pay with bKash/Nagad?",
          a: "Choose bKash or Nagad at checkout to see our number and the amount to send. In your app choose Send Money (not Payment) and send exactly that amount. Then enter the Transaction ID (TrxID) and your number in the order. We verify it and confirm your order.",
        },
        {
          q: "What are the delivery charges and time?",
          a: `Inside Dhaka ৳${c.dhaka} (${t.dhaka.en}), outside Dhaka ৳${c.outside} (${t.outside.en}). Times are estimates and may vary.`,
        },
        {
          q: "How can I check my order status?",
          a: "Log in and open \"My Account\" to see your orders and their status. If you ordered without an account, contact us with your order number.",
        },
        {
          q: "What if the size does not fit or the product has a problem?",
          a: `Let us know within ${POLICY.returnDays} days of receiving it. Conditions and process are described in the Terms page.`,
        },
        {
          q: "How can I cancel an order?",
          a: "Tell us with your order number as soon as possible, before the order is shipped. Once shipped it may not be possible to cancel.",
        },
        {
          q: "How can I contact you?",
          a: "The Contact page lists our phone, email, WhatsApp and Messenger.",
        },
      ],
    },
  },
};
