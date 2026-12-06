
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/set" && request.method === "POST") {
      const data = await request.json();
      await env.BOT_KV.put("message", data.message);
      return new Response("Message saved");
    }

    if (url.pathname === "/status") {
      return new Response("Telegram Auto Bot is running");
    }

    return new Response("Telegram Auto Message Bot");
  },

  async scheduled(event, env, ctx) {
    const message = await env.BOT_KV.get("message");
    const chatId = await env.BOT_KV.get("chat_id");

    if (!message || !chatId) return;

    await fetch(
      `https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message
        })
      }
    );
  }
};
