
export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(request.url);

    if (url.pathname === "/api/crypto") {
      try {
        if (!env.COINGECKO_API_KEY) {
          return Response.json(
            { error: "API key is not configured" },
            { status: 500, headers: corsHeaders }
          );
        }

        const response = await fetch(
          "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1",
          {
            headers: {
              "x-cg-demo-api-key": env.COINGECKO_API_KEY
            }
          }
        );

        const data = await response.json();

        return Response.json(data, {
          status: response.status,
          headers: corsHeaders
        });
      } catch (error) {
        return Response.json(
          { error: "Unable to retrieve crypto prices" },
          { status: 500, headers: corsHeaders }
        );
      }
    }

    return Response.json({
      message: "BiGGER WIN Crypto API is running!"
    }, { headers: corsHeaders });
  }
};
    
