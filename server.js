import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api", async (req, res) => {
  const url = req.query.url;
  if (!url) return res.json({ error: "URL TikTok tidak ditemukan" });

  try {
    // API parser gratis (stable)
    const api = `https://api.tikmate.app/api/lookup?url=${encodeURIComponent(url)}`;
    const response = await fetch(api);
    const data = await response.json();

    if (!data?.video_url) {
      return res.json({ error: "Gagal mengambil data video" });
    }

    const downloadUrl = `https://tikmate.app/download/${data.token}/${data.video_id}.mp4`;

    res.json({
      status: "success",
      download: downloadUrl
    });
  } catch (err) {
    res.json({ error: "Error server", detail: err.toString() });
  }
});

app.listen(3000, () => console.log("API berjalan di port 3000"));
