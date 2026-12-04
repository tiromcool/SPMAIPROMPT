export type YouTubeVideo = {
  id: string;
  title: string;
  published: string;
  dateLabel: string;
  url: string;
  thumbnail: string;
};

export const CHANNEL_ID = "UCHYobsBMmoBG23UjohhhxtQ";
export const CHANNEL_URL = "https://www.youtube.com/@saeidparvaneh";
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;

const fallbackEntries = [
  { id: "uo4yaRpj6rE", title: "نگاه تو | سعید پروانه | موزیک دراماتیک، احساسی، ملایم", published: "2026-11-27T07:57:31+00:00" },
  { id: "LS7mtPL4Ego", title: "نگاه تو همه‌دنیاست... بمون کنار قلب من تا با تو روبه‌راه بشم", published: "2026-11-25T05:00:59+00:00" },
  { id: "Dw_FcTqCq4I", title: "دارن آتیش میزنن، همه به جونو تنم...", published: "2026-11-21T06:57:35+00:00" },
  { id: "gipC-2c-Uss", title: "Endless Energy - High Energy Techno Festival Mix", published: "2026-11-20T07:08:48+00:00" },
  { id: "ta1kANrkAl0", title: "فقط حرف دله که اسیرتو شده", published: "2026-11-19T08:26:37+00:00" },
  { id: "CIE7JKrGkcI", title: "تب عشق | سعید پروانه | احساسی، عاشقانه و ملایم", published: "2026-11-12T13:54:28+00:00" },
  { id: "NHFrw_tos84", title: "دو ترانه عاشقانه با پیانو | سعید پروانه", published: "2026-11-06T11:40:09+00:00" },
  { id: "sIPmDnxQYwM", title: "موزیکی که باید زیر بارون پاییزی گوش داد", published: "2026-11-01T07:05:15+00:00" },
  { id: "9vseS1P6BPA", title: "چتر | سعید پروانه | موزیک عاشقانه، احساسی", published: "2026-10-30T08:15:09+00:00" },
  { id: "HPCKU13pKH0", title: "تنهایی بعد از تو فقط یه کلمه نبود! | سعید پروانه", published: "2026-10-27T07:19:44+00:00" },
  { id: "5We2ml-hOJM", title: "زیر بارون | سعید پروانه | احساسی، عاشقانه، دراماتیک", published: "2026-10-23T08:15:08+00:00" },
  { id: "GcmiCra0_LA", title: "اسیر تو | سعید پروانه | موزیک رسمی", published: "2026-10-16T08:19:50+00:00" },
];

const dateFormatter = new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeZone: "UTC" });

function decodeXml(value: string) {
  return value
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function cleanTitle(value: string) {
  const cleaned = decodeXml(value)
    .replace(/#[\p{L}\p{N}_]+/gu, "")
    .replace(/\s+/g, " ")
    .replace(/[.،,\u2026\s]+$/u, "")
    .trim();
  return cleaned || decodeXml(value).trim();
}

function makeVideo(id: string, rawTitle: string, published: string): YouTubeVideo {
  return {
    id,
    title: cleanTitle(rawTitle),
    published,
    dateLabel: dateFormatter.format(new Date(published)),
    url: `https://www.youtube.com/watch?v=${id}`,
    thumbnail: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
  };
}

const fallbackVideos = fallbackEntries.map((entry) => makeVideo(entry.id, entry.title, entry.published));

function readTag(block: string, tag: string) {
  const match = block.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`));
  return match ? match[1] : "";
}

export async function getYouTubeVideos(limit = 8): Promise<YouTubeVideo[]> {
  try {
    const response = await fetch(FEED_URL, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; Promptverse/1.0)" },
    });
    if (!response.ok) throw new Error(`YouTube feed responded with ${response.status}`);
    const xml = await response.text();
    const videos = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
      .map((match) => {
        const block = match[1];
        const id = readTag(block, "yt:videoId").trim();
        const title = readTag(block, "title");
        const published = readTag(block, "published").trim();
        return id && title && published ? makeVideo(id, title, published) : null;
      })
      .filter((video): video is YouTubeVideo => Boolean(video))
      .slice(0, limit);
    return videos.length ? videos : fallbackVideos.slice(0, limit);
  } catch {
    return fallbackVideos.slice(0, limit);
  }
}
