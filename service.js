const express = require("express");
const fetch = require("node-fetch");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from 'public' folder
app.use(express.static(path.join(__dirname, "public")));

const EPOSNOW_API_TOKEN = process.env.EPOSNOW_API_TOKEN;

if (!EPOSNOW_API_TOKEN) {
  console.error("ERROR: EPOSNOW_API_TOKEN environment variable not set");
  process.exit(1);
}

app.get("/products", async (req, res) => {
  try {
    const response = await fetch("https://api.eposnowhq.com/api/V1/Product", {
      headers: {
        Authorization: `Basic ${EPOSNOW_API_TOKEN}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Epos Now API error: ${response.status} ${response.statusText}`);
    }

    const products = await response.json();
    res.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// Fallback route to serve frontend
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`App running on port ${PORT}`);
});
