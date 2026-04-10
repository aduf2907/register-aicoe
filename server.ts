import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for registration
  app.post("/api/register", async (req, res) => {
    try {
      const visitorData = req.body;
      console.log("Received visitor registration:", visitorData);

      const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;

      if (webhookUrl) {
        try {
          const response = await fetch(webhookUrl, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(visitorData),
          });

          if (!response.ok) {
            console.error("Failed to send data to Google Sheets:", await response.text());
          } else {
            console.log("Data successfully sent to Google Sheets");
          }
        } catch (error) {
          console.error("Error sending data to Google Sheets:", error);
        }
      } else {
        console.warn("GOOGLE_SHEET_WEBHOOK_URL is not set. Data will only be logged to console.");
      }

      res.status(200).json({ success: true, message: "Registration successful" });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
