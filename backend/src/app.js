import cors from "cors";
import express from "express";
import { convertUnit, supportedConversions } from "./conversions.js";

export const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.get("/api/conversions", (_request, response) => {
  response.json({ conversions: supportedConversions });
});

app.post("/api/convert", (request, response) => {
  try {
    const { category, from, to, value } = request.body;

    if (!category || !from || !to || value === undefined) {
      return response.status(400).json({
        error: "Les champs category, from, to et value sont obligatoires.",
      });
    }

    const result = convertUnit({ category, from, to, value });
    return response.json({
      category,
      from,
      to,
      value: Number(value),
      result,
    });
  } catch (error) {
    return response.status(400).json({ error: error.message });
  }
});

app.use((_request, response) => {
  response.status(404).json({ error: "Route introuvable." });
});
