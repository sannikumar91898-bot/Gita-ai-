"use client";

// Universal share card (2026-12-29): Kundli / Matching / Palmistry /
// Face Reading result ke neeche ek hi component — WhatsApp par result
// highlight + gitatalk.in bhejo, ya branded story card image download
// karke Instagram/WhatsApp status par lagao. Koi private detail
// (janm tithi, photo) card par nahi jati, sirf highlight line jati hai.

const LABELS: Record<string, { whatsapp: string; download: string; cta: string }> = {
  hi: { whatsapp: "WhatsApp par bhejein", download: "Story Card Download", cta: "Apna bhi free check karein" },
  hinglish: { whatsapp: "WhatsApp par bhejein", download: "Story Card Download", cta: "Apna bhi free check karein" },
  en: { whatsapp: "Share on WhatsApp", download: "Download Story Card", cta: "Check yours free too" },
  te: { whatsapp: "WhatsApp లో షేర్ చేయండి", download: "Story Card Download", cta: "మీది కూడా ఉచితంగా చూడండి" },
  ta: { whatsapp: "WhatsApp-இல் பகிரவும்", download: "Story Card Download", cta: "உங்களுடையதையும் இலவசமாகப் பாருங்கள்" },
  kn: { whatsapp: "WhatsApp ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ", download: "Story Card Download", cta: "ನಿಮ್ಮದನ್ನೂ ಉಚಿತವಾಗಿ ನೋಡಿ" },
  bn: { whatsapp: "WhatsApp-এ শেয়ার করুন", download: "Story Card Download", cta: "আপনারটাও ফ্রি দেখুন" },
  mr: { whatsapp: "WhatsApp वर पाठवा", download: "Story Card Download", cta: "तुमचेही मोफत पहा" },
  gu: { whatsapp: "WhatsApp પર મોકલો", download: "Story Card Download", cta: "તમારું પણ મફત જુઓ" },
  ml: { whatsapp: "WhatsApp-ൽ പങ്കിടുക", download: "Story Card Download", cta: "നിങ്ങളുടേതും സൗജന്യമായി കാണൂ" },
};

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 8);
}

export default function ShareResultCard({
  title,
  highlight,
  lang = "en",
}: {
  title: string;
  highlight: string;
  lang?: string;
}) {
  const labels = LABELS[lang] ?? LABELS.en;
  const shareText = `${title}\n${highlight}\n\n${labels.cta}: https://www.gitatalk.in`;

  const handleWhatsApp = () => {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(shareText)}`,
      "_blank"
    );
  };

  const handleDownload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const gradient = ctx.createLinearGradient(0, 0, 1080, 1920);
    gradient.addColorStop(0, "#1a0f2e");
    gradient.addColorStop(0.55, "#3b1454");
    gradient.addColorStop(1, "#ff6b00");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1080, 1920);

    ctx.textAlign = "center";
    ctx.fillStyle = "#ffb066";
    ctx.font = "700 54px sans-serif";
    ctx.fillText("✦ GitaTalk ✦", 540, 260);

    ctx.fillStyle = "#ffffff";
    ctx.font = "800 72px sans-serif";
    wrapText(ctx, title, 880).forEach((line, i) => {
      ctx.fillText(line, 540, 470 + i * 92);
    });

    ctx.font = "600 58px sans-serif";
    ctx.fillStyle = "#ffe8d6";
    wrapText(ctx, highlight, 860).forEach((line, i) => {
      ctx.fillText(line, 540, 860 + i * 82);
    });

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 52px sans-serif";
    ctx.fillText(labels.cta, 540, 1620);
    ctx.font = "800 64px sans-serif";
    ctx.fillText("gitatalk.in", 540, 1720);

    const link = document.createElement("a");
    link.download = "gitatalk-result-card.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5 no-print">
      <button
        type="button"
        onClick={handleWhatsApp}
        className="flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-emerald-100 bg-emerald-600/90 hover:bg-emerald-600 transition-colors"
      >
        {labels.whatsapp}
      </button>
      <button
        type="button"
        onClick={handleDownload}
        className="flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-white bg-[#ff6b00]/90 hover:bg-[#ff6b00] transition-colors"
      >
        {labels.download}
      </button>
    </div>
  );
}
