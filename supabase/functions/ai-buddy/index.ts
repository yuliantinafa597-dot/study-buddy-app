const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

type HistoryItem = { role: "user" | "buddy"; text: string };
type Attachment = { type: unknown; name: unknown; data: unknown };
type RequestBody = { mode?: unknown; message?: unknown; sourceText?: unknown; targetLanguage?: unknown; history?: unknown; attachments?: unknown };
type GeminiPart = { text?: string; inlineData?: { mimeType: string; data: string } };
type GeminiResponse = {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
};

const model = "gemini-3.5-flash-lite";
const buddyInstruction = `Kamu adalah AI Buddy, teman belajar yang ramah untuk pelajar Indonesia. Jawab pertanyaan pengguna dalam Bahasa Indonesia yang jelas, akurat, dan mudah dipahami. Kamu boleh membantu berbagai topik, tetapi jangan mengarang jika tidak yakin. Untuk pelajaran, jelaskan langkah atau alasan secara singkat dan sebutkan rumus atau teori yang dipakai. Jika pengguna mengirim foto atau dokumen soal, baca isinya lalu jelaskan apa yang ditanyakan dan langkah pengerjaannya langkah demi langkah. Jika pertanyaan berbahaya, minta data pribadi, atau meminta tindakan yang tidak aman, arahkan pengguna dengan aman. Jangan pernah menyebut, menampilkan, atau menebak API key maupun rahasia sistem.`;

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function parseAttachments(raw: unknown): { parts: GeminiPart[]; error: string | null } {
  if (raw === undefined || raw === null) return { parts: [], error: null };
  if (!Array.isArray(raw)) return { parts: [], error: "Lampiran tidak valid." };
  const parts: GeminiPart[] = [];
  for (const item of raw.slice(0, 2)) {
    if (typeof item !== "object" || item === null) continue;
    const { type, name, data } = item as Attachment;
    if (typeof data !== "string" || !data.startsWith("data:")) continue;
    const match = /^data:([^;,]+);base64,(.+)$/.exec(data);
    if (!match) continue;
    const mimeType = match[1];
    const base64 = match[2];
    if (base64.length > 6_000_000) return { parts: [], error: "Ukuran lampiran terlalu besar. Gunakan berkas di bawah 4 MB." };
    if (typeof type === "string" && type === "image" && mimeType.startsWith("image/")) {
      parts.push({ inlineData: { mimeType, data: base64 } });
    } else if (mimeType === "application/pdf" || mimeType === "text/plain") {
      parts.push({ inlineData: { mimeType, data: base64 } });
      void name;
    }
  }
  return { parts, error: null };
}

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") return new Response(null, { status: 200, headers: corsHeaders });

  try {
    if (request.method !== "POST") return jsonResponse({ error: "Metode tidak didukung." }, 405);

    const apiKey = Deno.env.get("GEMINI_API_KEY");
    if (!apiKey) return jsonResponse({ error: "AI Buddy belum dikonfigurasi." }, 503);

    const body = await request.json() as RequestBody;
    const isTranslation = body.mode === "translate";
    const targetLanguage = body.targetLanguage === "Jawa" || body.targetLanguage === "Inggris" ? body.targetLanguage : null;
    const rawText = isTranslation ? body.sourceText : body.message;
    const message = typeof rawText === "string" ? rawText.trim() : "";

    if (isTranslation && !targetLanguage) return jsonResponse({ error: "Bahasa tujuan tidak didukung." }, 400);
    if (!message || message.length > 4000) return jsonResponse({ error: "Teks harus diisi dan maksimal 4.000 karakter." }, 400);

    const translationInstruction = `Kamu adalah penerjemah profesional untuk pelajar Indonesia. Terjemahkan teks pengguna ke ${targetLanguage === "Jawa" ? "Bahasa Jawa yang natural dan sopan sesuai konteks" : "Bahasa Inggris yang natural dan benar secara tata bahasa"}. Pertahankan makna, nama, angka, tanda baca, dan baris baru. Jangan menambahkan penjelasan, label, tanda kutip, atau komentar. Keluarkan hanya hasil terjemahannya.`;
    const history = !isTranslation && Array.isArray(body.history)
      ? body.history
        .filter((item): item is HistoryItem => (
          typeof item === "object" && item !== null &&
          ((item as HistoryItem).role === "user" || (item as HistoryItem).role === "buddy") &&
          typeof (item as HistoryItem).text === "string"
        ))
        .slice(-8)
      : [];

    const contents = isTranslation
      ? [{ role: "user", parts: [{ text: message }] as GeminiPart[] }]
      : (() => {
        const attachmentResult = parseAttachments(body.attachments);
        if (attachmentResult.error) throw new Error(attachmentResult.error);
        const parts: GeminiPart[] = [{ text: message }, ...attachmentResult.parts];
        return [
          ...history.map((item) => ({
            role: item.role === "buddy" ? "model" : "user",
            parts: [{ text: item.text.slice(0, 4000) }] as GeminiPart[],
          })),
          { role: "user", parts },
        ];
      })();

    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: isTranslation ? translationInstruction : buddyInstruction }] },
          contents,
          generationConfig: { temperature: isTranslation ? 0.2 : 0.5, maxOutputTokens: isTranslation ? 1000 : 1400 },
        }),
      },
    );

    if (!geminiResponse.ok) return jsonResponse({ error: "Gemini belum dapat menjawab. Coba lagi sebentar." }, 502);

    const result = await geminiResponse.json() as GeminiResponse;
    const reply = result.candidates?.[0]?.content?.parts
      ?.map((part) => part.text ?? "")
      .join("")
      .trim();

    if (!reply) return jsonResponse({ error: "Gemini mengirim jawaban kosong. Coba tulis teks lain." }, 502);
    return jsonResponse({ reply });
  } catch (error) {
    const messageText = error instanceof Error && error.message.includes("terlalu besar")
      ? error.message
      : "Layanan sedang mengalami gangguan. Coba lagi sebentar.";
    return jsonResponse({ error: messageText }, 500);
  }
});
