import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";

const app = express();
app.use(cors());
app.use(express.json());

// Sử dụng biến môi trường cho kết nối
const pool = mysql.createPool({
  uri: process.env.SINGLESTORE_URL
});

app.post("/query", async (req, res) => {
  try {
    const { query } = req.body;
    if (!query) return res.status(400).json({ error: "Missing query" });

    console.log(`Executing query: ${query}`);  // Log query

    // Kết nối và thực thi truy vấn
    const [rows] = await pool.query(query);
    console.log(`Query result: ${JSON.stringify(rows)}`);  // Log kết quả query

    res.json({ rows });
  } catch (err) {
    console.error("Error executing query: ", err); // Log lỗi chi tiết
    res.status(500).json({ error: "Internal Server Error", details: err.message });
  }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));
