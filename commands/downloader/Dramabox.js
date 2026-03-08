import axios from "axios";

const API_BASE = "https://nb-dramabox-gentoken.vercel.app";

let session = {
  token: "",
  deviceid: "",
  androidid: "",
};

// ===== INIT TOKEN =====
async function generateToken() {
  const res = await axios.get(`${API_BASE}/generate-token`);
  if (!res.data?.status) throw "No se pudo generar token";
  session.token = res.data.data.sn;
  session.deviceid = res.data.data.device_id;
  session.androidid = res.data.data.android_id;
}

// ===== SIGN BODY =====
async function signBody(body) {
  const res = await axios.post(`${API_BASE}/sign`, {
    body,
    device_id: session.deviceid,
    android_id: session.androidid,
    token: session.token,
  });
  return res.data?.data?.sn;
}

function localTime() {
  const d = new Date(Date.now() + 7 * 3600000);
  return d.toISOString().replace("Z", " +0700");
}

// ===== API REQUEST =====
async function apiPost(url, body) {
  const sn = await signBody(body);
  if (!sn) throw "No signature";

  const headers = {
    "User-Agent": "okhttp/4.10.0",
    "Content-Type": "application/json",
    "tn": `Bearer ${session.token}`,
    "device-id": session.deviceid,
    "android-id": session.androidid,
    "sn": sn,
    "local-time": localTime(),
    "language": "in",
    "current-language": "in",
    "package-name": "com.storymatrix.drama",
  };

  const res = await axios.post(url, body, { headers });
  return res.data?.data;
}

// ===== PLUGIN =====
export default {
  command: ["dramabox", "dbox"],
  tags: ["search", "video"],
  help: [
    "#dramabox <nombre>",
    "#dboxep <id>",
    "#dboxplay <bookId>|<epId>",
  ],

  run: async (client, m, args) => {
    const cmd = m.command;

    // INIT TOKEN
    if (!session.token) await generateToken();

    // ===== SEARCH =====
    if (cmd === "dramabox" || cmd === "dbox") {
      const q = args.join(" ");
      if (!q) return m.reply("✘ Escribe el nombre del drama");

      const data = await apiPost(
        "https://sapi.dramaboxdb.com/drama-box/search/suggest",
        { keyword: q }
      );

      if (!data?.suggestList?.length)
        return m.reply("✘ Sin resultados");

      global.dbx = global.dbx || {};
      global.dbx[m.sender] = data.suggestList;

      let txt = `🔎 *Resultados:* ${q}\n\n`;
      data.suggestList.slice(0, 10).forEach((d, i) => {
        txt += `${i + 1}. *${d.bookName}*\n🆔 ${d.bookId}\n\n`;
      });

      txt += "📌 Usa:\n#dboxep <bookId>";
      return m.reply(txt);
    }

    // ===== EPISODES =====
    if (cmd === "dboxep") {
      const bookId = args[0];
      if (!bookId) return m.reply("✘ Falta bookId");

      const eps = await apiPost(
        "https://sapi.dramaboxdb.com/drama-box/chapterv2/batch/load",
        {
          boundaryIndex: 0,
          index: 1,
          currencyPlaySource: "bot",
          preLoad: false,
          bookId,
        }
      );

      if (!eps?.chapterList?.length)
        return m.reply("✘ No hay episodios");

      global.dbx_eps = global.dbx_eps || {};
      global.dbx_eps[m.sender] = eps.chapterList;

      let txt = `🎬 *Episodios*\n\n`;
      eps.chapterList.slice(0, 10).forEach((e, i) => {
        txt += `${i + 1}. ${e.chapterName}\n🆔 ${e.chapterId}\n\n`;
      });

      txt += "▶️ Usa:\n#dboxplay <bookId>|<chapterId>";
      return m.reply(txt);
    }

    // ===== PLAY / DOWNLOAD =====
    if (cmd === "dboxplay") {
      const [bookId, chapterId] = args.join("").split("|");
      if (!bookId || !chapterId)
        return m.reply("✘ Formato: #dboxplay bookId|chapterId");

      const data = await apiPost(
        "https://sapi.dramaboxdb.com/drama-box/chapter/play",
        {
          bookId,
          chapterId,
          playSource: "bot",
        }
      );

      const video =
        data?.playInfo?.videoUrl ||
        data?.playInfo?.m3u8Url;

      if (!video) return m.reply("✘ No se encontró video");

      // ENVÍA VIDEO
      await client.sendMessage(
        m.chat,
        {
          video: { url: video },
          caption: "🎬 DramaBox",
        },
        { quoted: m }
      );
    }
  },
};
