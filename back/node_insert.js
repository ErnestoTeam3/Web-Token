// insert_user.js
import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config();

const run = async () => {
  // Conectar a la DB usando .env
  const db = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  const username = "alumno";            
  const plainPassword = "Prueba1234!"; 

  // Genera hash bcrypt
  const hashed = await bcrypt.hash(plainPassword, 10);

  // Inserta en la tabla users
  await db.execute(
    "INSERT INTO users (username, password) VALUES (?, ?)",
    [username, hashed]
  );

  console.log("✅ Usuario creado:", username);
  console.log("🔐 Contraseña (plano):", plainPassword);
  console.log("🔑 Hash bcrypt guardado en DB:", hashed);
  await db.end();
  process.exit(0);
};

run().catch((err) => {
  console.error("Error:", err.message || err);
  process.exit(1);
});
