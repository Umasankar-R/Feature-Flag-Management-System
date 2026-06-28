import bcrypt from "bcrypt";
import "../src/config/env.js";

const password = "admin123";

const storedHash =
  process.env.SUPER_ADMIN_PASSWORD_HASH;

const run = async () => {
  const isMatch = await bcrypt.compare(
    password,
    storedHash
  );

  console.log(isMatch);
};

run();