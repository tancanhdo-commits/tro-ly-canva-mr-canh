"use client";
import { useState } from "react";

export default function Home() {
  const [noiDung, setNoiDung] = useState("");
  const [doiTuong, setDoiTuong] = useState("");
  const [nhiemVu, setNhiemVu] = useState("");
  const [prompt, setPrompt] = useState("");

  const taoPrompt = () => {
    const text = `
Bạn là một trợ lý AI chuyên thiết kế SẢN PHẨM HỌC TẬP TRỰC QUAN
dùng cho giáo viên giao bài tập cho học sinh thông qua CANVA AI.

MÔN HỌC / CHỦ ĐỀ:
${noiDung}

ĐỐI TƯỢNG HỌC SINH:
${doiTuong}

NHIỆM VỤ HỌC TẬP:
${nhiemVu}

YÊU CẦU:
- Trình bày trực quan, dễ hiểu
- Phù hợp lứa tuổi và chương trình
- Có hướng dẫn rõ ràng cho học sinh
- Dùng được trực tiếp trong Canva AI
- Có thể in ra hoặc nộp online
`.trim();

    setPrompt(text);
  };

  return (
    <main style={{ maxWidth: 800, margin: "40px auto", fontFamily: "Arial" }}>
      <h1>🎓 Trợ lý tạo Prompt cho Canva AI</h1>

      <textarea
        placeholder="Nội dung / Chủ đề"
        onChange={(e) => setNoiDung(e.target.value)}
        style={{ width: "100%", height: 80 }}
      />

      <textarea
        placeholder="Đối tượng học sinh"
        onChange={(e) => setDoiTuong(e.target.value)}
        style={{ width: "100%", height: 60, marginTop: 10 }}
      />

      <textarea
        placeholder="Nhiệm vụ học tập"
        onChange={(e) => setNhiemVu(e.target.value)}
        style={{ width: "100%", height: 80, marginTop: 10 }}
      />

      <button onClick={taoPrompt} style={{ marginTop: 15 }}>
        TẠO PROMPT
      </button>

      <pre style={{ marginTop: 20, whiteSpace: "pre-wrap" }}>
        {prompt}
      </pre>
    </main>
  );
}
