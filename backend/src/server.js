import dotenv from "dotenv";
import app from "./app.js";
import { testDbConnection } from "./config/testDb.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

testDbConnection();

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

