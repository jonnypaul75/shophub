import { useState } from "react";
import { shops } from "../data/sampleData";
import type { ShopVideo } from "../types";

export default function SocialManagement() {
  const [videos, setVideos] = useState<ShopVideo[]>([]);
  const [form, setForm] = useState({ shopId: 1, title: "", url: "", type: "reel" as "reel" | "youtube" });

  const save = (event: React.FormEvent) => {
    event.preventDefault();
    setVideos((current) => [...current, { ...form, id: Date.now() }]);
    setForm({ ...form, title: "", url: "" });
  };

  return (
    <section className="page-section">
      <div className="page-heading"><span className="eyebrow">Content management</span><h1>Shop social videos</h1><p>Manage the Reels and YouTube videos displayed on shop pages.</p></div>
      <form className="form-card" onSubmit={save}>
        <label>Shop<select value={form.shopId} onChange={(e) => setForm({ ...form, shopId: Number(e.target.value) })}>{shops.map((shop) => <option key={shop.id} value={shop.id}>{shop.name}</option>)}</select></label>
        <label>Video title<input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></label>
        <label>Video URL<input required type="url" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} /></label>
        <label>Type<select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as "reel" | "youtube" })}><option value="reel">Instagram Reel</option><option value="youtube">YouTube</option></select></label>
        <button className="primary-button">Add video</button>
      </form>
      <div className="video-links">
        {videos.map((video) => <a key={video.id} href={video.url} target="_blank" rel="noreferrer">{video.title} — {video.type}</a>)}
      </div>
    </section>
  );
}