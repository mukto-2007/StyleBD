import fs from "fs";

const f = "src/components/Navbar.js";
let s = fs.readFileSync(f, "utf8");
if (s.includes('href: "/admin"')) {
  console.log("আগেই হয়েছে");
  process.exit(0);
}
const from = "{ href: accountHref, label: accountLabel },";
if (!s.includes(from)) {
  console.log("লাইন পাওয়া যায়নি, আমাকে জানান");
  process.exit(1);
}
s = s.replace(
  from,
  () =>
    from +
    '\n    ...(user && user.role === "admin" ? [{ href: "/admin", label: lang === "bn" ? "অ্যাডমিন" : "Admin" }] : []),'
);
fs.writeFileSync(f, s);
console.log("ঠিক:", f);
