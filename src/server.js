import dotenv from "dotenv";
import express from "express";
import path from "path";
import { instagramAuth, instagramCallback } from "./instagram.js";

dotenv.config();

const app = express();
const __dirname = path.resolve();

app.use(express.static(path.join(__dirname, "public")));

app.get("/auth/instagram", instagramAuth);
app.get("/auth/instagram/callback", instagramCallback);

const _PORT = process.env.PORT || 3000

app.listen(_PORT, () => {
  console.log(`Server running at http://localhost:${_PORT}`);
});
