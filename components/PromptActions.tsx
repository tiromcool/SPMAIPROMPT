"use client";

import { useState } from "react";
import { Copy, Download, Mail, Send, Bookmark, Share2 } from "lucide-react";
import { sitePath } from "@/lib/sitePath";

export default function PromptActions({ promptText, title }: { promptText: string; title: string }) {
  const [copied, setCopied] = useState(false);

  const copyPrompt = async () => {
    await navigator.clipboard.writeText(promptText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const downloadTxt = () => {
    const blob = new Blob([promptText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${title.replace(/[<>:"/\\|?*]/g, "-")}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const gmail = `https://mail.google.com/mail/?view=cm&su=${encodeURIComponent(title)}&body=${encodeURIComponent(promptText)}`;
  const pageUrl = typeof window === "undefined" ? sitePath("/prompts/") : window.location.href;
  const telegram = `https://telegram.me/share/url?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(promptText)}`;
  const shareChatGPT = () => { copyPrompt(); window.open("https://chatgpt.com/", "_blank", "noopener,noreferrer"); };

  return (
    <>
      <pre className="prompt-box"><code>{promptText}</code></pre>
      <div className="prompt-actions">
        <button className="action-primary" onClick={copyPrompt}><Copy size={17} />{copied ? "کپی شد" : "کپی پرامپت"}</button>
        <button onClick={downloadTxt}><Download size={17} />TXT</button>
        <a href={gmail} target="_blank" rel="noreferrer"><Mail size={17} />Gmail</a>
        <a href={telegram} target="_blank" rel="noreferrer"><Send size={17} />تلگرام</a>
        <button onClick={shareChatGPT}>ChatGPT</button>
        <button onClick={() => navigator.share?.({ title, text: promptText, url: window.location.href })}><Share2 size={17} />اشتراک‌گذاری</button>
        <button><Bookmark size={17} />نشانک</button>
      </div>
    </>
  );
}
