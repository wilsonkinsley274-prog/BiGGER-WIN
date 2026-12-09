
export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Content-Type": "application/json"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(request.url);

    if (url.pathname === "/") {
      return Response.json(
        { message: "BiGGER WIN Crypto API is running!" },
        { headers: corsHeaders }
      );
    }

    if (url.pathname === "/prices") {
      const apiKey = env.COINGECKO_API_KEY;

      if (!apiKey) {
        return Response.json(
          { error: "CoinGecko API key is not configured." },
          { status: 500, headers: corsHeaders }
        );
      }

      const response = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1",
        {
          headers: {
            "x-cg-demo-api-key": apiKey
          }
        }
      );

      const data = await response.json();

      return Response.json(data, {
        status: response.status,
        headers: corsHeaders
      });
    }

    return Response.json(
      { error: "Route not found" },
      { status: 404, headers: corsHeaders }
    );
  }
};
            
