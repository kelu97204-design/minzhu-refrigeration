export default {
  async fetch(request, env) {
    const reqUrl = new URL(request.url);
    if (reqUrl.hostname === "www.coolmeike.com") {
      return Response.redirect(`https://coolmeike.com${reqUrl.pathname}${reqUrl.search}`, 301);
    }

    const response = await env.ASSETS.fetch(request);
    const acceptsHtml = request.headers.get("accept")?.includes("text/html");

    if (response.status !== 404 || !acceptsHtml || !["GET", "HEAD"].includes(request.method)) {
      return response;
    }

    const indexUrl = new URL(request.url);
    indexUrl.pathname = "/index.html";
    indexUrl.search = "";
    return env.ASSETS.fetch(new Request(indexUrl, request));
  },
};
