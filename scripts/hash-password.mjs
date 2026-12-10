import bcrypt from "bcryptjs";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

const rl = createInterface({ input: stdin, output: stdout });
const password = await rl.question("Contraseña para el administrador (mínimo 12 caracteres): ");
rl.close();
if (password.length < 12) {
  console.error("La contraseña debe tener al menos 12 caracteres.");
  process.exit(1);
}
console.log("\nCopia este hash en ADMIN_PASSWORD_HASH dentro de .env y Vercel:\n");
console.log(await bcrypt.hash(password, 12));
