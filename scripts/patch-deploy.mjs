import fs from "fs";

function patch(file, from, to) {
  let s = fs.readFileSync(file, "utf8");
  if (s.includes(to)) {
    console.log("আগেই হয়েছে:", file);
    return;
  }
  if (!s.includes(from)) {
    console.log("পাওয়া যায়নি:", file);
    return;
  }
  fs.writeFileSync(file, s.replace(from, () => to));
  console.log("ঠিক:", file);
}

// হোস্টিংয়ের পেছনে থাকলে আসল ঠিকানা x-forwarded-host-এ আসে
patch(
  "src/proxy.js",
  'same = new URL(origin).host === headers.get("host");',
  'same = new URL(origin).host === (headers.get("x-forwarded-host") || headers.get("host"));'
);

// Netlify ক্রেতার আসল আইপি আলাদা হেডারে দেয়
patch(
  "src/lib/rateLimit.js",
  'const xf = request.headers.get("x-forwarded-for");',
  'const nf = request.headers.get("x-nf-client-connection-ip");\n  if (nf) return nf.trim();\n  const xf = request.headers.get("x-forwarded-for");'
);

if (!fs.existsSync("netlify.toml")) {
  fs.writeFileSync(
    "netlify.toml",
    '[build]\n  command = "npm run build"\n\n[build.environment]\n  NODE_VERSION = "22"\n'
  );
  console.log("ঠিক: netlify.toml");
} else {
  console.log("আগেই আছে: netlify.toml");
}
