import fs from "fs";

const IMPORT_ANCHOR = 'import { NextResponse } from "next/server";';
const FN = "export async function POST(request) {";
const jobs = [
  ["src/app/api/auth/login/route.js", "login", 10, 900],
  ["src/app/api/auth/register/route.js", "register", 5, 3600],
  ["src/app/api/orders/route.js", "order", 10, 3600],
];

for (const [f, name, max, win] of jobs) {
  let s = fs.readFileSync(f, "utf8");
  if (s.includes("limitRequest")) { console.log("আগেই হয়েছে:", f); continue; }
  if (!s.includes(IMPORT_ANCHOR) || !s.includes(FN)) { console.log("পাওয়া যায়নি:", f); continue; }
  s = s.replace(IMPORT_ANCHOR, () => IMPORT_ANCHOR + '\nimport { limitRequest } from "@/lib/rateLimit";');
  s = s.replace(
    FN,
    () => FN + `\n  const limited = await limitRequest(request, "${name}", ${max}, ${win});\n  if (limited) return limited;\n`
  );
  fs.writeFileSync(f, s);
  console.log("ঠিক:", f);
}

// "অনেকবার চেষ্টা" বার্তা
const t = "src/lib/authText.js";
let a = fs.readFileSync(t, "utf8");
if (a.includes("tooMany")) {
  console.log("আগেই হয়েছে:", t);
} else {
  const bn = 'server: "কিছু একটা সমস্যা হয়েছে, একটু পরে আবার চেষ্টা করুন।",';
  const en = 'server: "Something went wrong, please try again shortly.",';
  if (!a.includes(bn) || !a.includes(en)) {
    console.log("পাওয়া যায়নি:", t);
  } else {
    a = a.replace(bn, () => bn + '\n      tooMany: "অনেকবার চেষ্টা করা হয়েছে, কিছুক্ষণ পরে আবার চেষ্টা করুন।",');
    a = a.replace(en, () => en + '\n      tooMany: "Too many attempts, please try again later.",');
    fs.writeFileSync(t, a);
    console.log("ঠিক:", t);
  }
}
