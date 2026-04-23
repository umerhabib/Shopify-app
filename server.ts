import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Simulated Shopify API Proxy
  // In a real app, you would use SHOP_ACCESS_TOKEN env var and call Shopify Admin API
  app.get("/api/shopify/order/:orderNumber", async (req, res) => {
    const { orderNumber } = req.params;
    const { email } = req.query;

    console.log(`Searching for order: ${orderNumber} for email: ${email}`);

    // Mock data for demonstration
    // Realistic Shopify response structure
    const mockOrder = {
      id: "gid://shopify/Order/123456789",
      name: orderNumber,
      email: email,
      status: "fulfilled",
      fulfillment_status: "shipped",
      display_financial_status: "paid",
      total_price: "125.00",
      currency_code: "USD",
      line_items: [
        { title: "Premium Leather Jacket", quantity: 1, price: "95.00", image: "https://images.unsplash.com/photo-1551028711-031c50708760?auto=format&fit=crop&q=80&w=200" },
        { title: "Classic White Tee", quantity: 2, price: "15.00", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=200" }
      ],
      shipping_address: {
        address1: "123 Innovation Drive",
        city: "San Francisco",
        province: "California",
        country: "United States",
        zip: "94103"
      },
      tracking_url: "https://www.fedex.com/tracking",
      tracking_number: "TRACK7890123456",
      created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
      updated_at: new Date().toISOString()
    };

    // Return mock data for all searches in this demo
    // In production, you'd validate the email against Shopify record
    res.json(mockOrder);
  });

  // Analytics Proxy (Optional: Store in DB directly from frontend but proxying keeps keys secret)
  app.post("/api/analytics/track", (req, res) => {
    // Logic to store analytics in Firestore via Admin SDK (not present in standard client build)
    // Or just log it for now
    console.log("Analytics event received:", req.body);
    res.status(200).send({ status: "tracked" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
