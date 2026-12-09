import fs from "fs";
import readline from "readline/promises";

const FILE = ".env.local";
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = async (q) => (await rl.question(q)).replace(/[\r\n]/g, "").trim();

const phone = await ask("Shop phone (e.g. 01712345678, Enter to skip): ");
const email = await ask("Email (Enter to skip): ");
const address = await ask("Address in one line (Enter to skip): ");
let wa = (await ask("WhatsApp number (e.g. 01712345678, Enter to skip): ")).replace(/\D/g, "");
const ms = await ask("Facebook page username or link, for Messenger (Enter to skip): ");
rl.close();

if (wa.startsWith("0")) wa = "88" + wa;
const msUser = ms
  .split(/[?#]/)[0]
  .split("/")
  .filter(Boolean)
  .pop();
const msClean = (msUser || "").replace(/[^A-Za-z0-9._-]/g, "");

let env = fs.existsSync(FILE) ? fs.readFileSync(FILE, "utf8") : "";
env = env
  .split("\n")
  .filter((l) => !/^NEXT_PUBLIC_(CONTACT_|WHATSAPP|MESSENGER)/.test(l))
  .join("\n")
  .replace(/\n*$/, "\n");

const clean = (v) => v.replace(/["\\$`]/g, "");
env += `NEXT_PUBLIC_CONTACT_PHONE="${clean(phone)}"\n`;
env += `NEXT_PUBLIC_CONTACT_EMAIL="${clean(email)}"\n`;
env += `NEXT_PUBLIC_CONTACT_ADDRESS="${clean(address)}"\n`;
env += `NEXT_PUBLIC_WHATSAPP="${wa}"\n`;
env += `NEXT_PUBLIC_MESSENGER="${msClean}"\n`;
fs.writeFileSync(FILE, env);
console.log("Saved contact details to .env.local");
