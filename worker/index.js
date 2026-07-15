const service = "last-human-employee";

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json(
        {
          ok: true,
          service,
          runtime: "cloudflare-workers",
        },
        {
          headers: {
            "Cache-Control": "no-store",
          },
        },
      );
    }

    return new Response("Not Found", { status: 404 });
  },
};
