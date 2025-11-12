export default async function handler(req, res) {
  try {
    const targetBase = "http://8.209.201.108:8080/jp_ware/app/autoSetExpressNo";
    const query = req.url.split("?")[1] || "";
    const targetUrl = `${targetBase}?${query}`;

    const response = await fetch(targetUrl, {
      method: "GET",
      headers: {
        "User-Agent": "VercelProxy",
        "Accept": "*/*",
      },
    });

    const text = await response.text();
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.status(response.status).send(text);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
