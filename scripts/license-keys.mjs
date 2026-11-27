// Swipeout license keys.
//   node scripts/license-keys.mjs gen <file>            make a signing key pair; writes the private JWK to <file>
//   node scripts/license-keys.mjs sign <file> <id> [email]   sign a key by hand (resends, tests)
//   node scripts/license-keys.mjs pub <file>             print the public key for license.py and site/license.js
// The private JWK is the Worker secret LICENSE_PRIVATE_JWK. Never commit it.
import { generateKeyPairSync, createPrivateKey, sign } from "node:crypto";
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const [cmd, file, ...rest] = process.argv.slice(2);
const b64url = (buf) => Buffer.from(buf).toString("base64url");

if (cmd === "gen") {
  if (!file) throw new Error("usage: gen <file>");
  if (existsSync(file)) throw new Error(`${file} exists; refusing to overwrite a signing key`);
  const { privateKey } = generateKeyPairSync("ed25519");
  const jwk = privateKey.export({ format: "jwk" });
  writeFileSync(file, JSON.stringify(jwk), { mode: 0o600 });
  console.log(`private key written to ${file}`);
  console.log(`public key: ${jwk.x}`);
} else if (cmd === "pub") {
  console.log(JSON.parse(readFileSync(file, "utf8")).x);
} else if (cmd === "sign") {
  const [id, email = ""] = rest;
  if (!id) throw new Error("usage: sign <file> <id> [email]");
  const key = createPrivateKey({ key: JSON.parse(readFileSync(file, "utf8")), format: "jwk" });
  const payload = Buffer.from(JSON.stringify({ v: 1, id, email, iat: Math.floor(Date.now() / 1000) }));
  console.log(`SWIPEOUT-${b64url(payload)}.${b64url(sign(null, payload, key))}`);
} else {
  console.log("commands: gen <file> | pub <file> | sign <file> <id> [email]");
}
