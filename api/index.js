const { handler } = require('../netlify/functions/api.cjs');

module.exports = async function vercelApi(req, res) {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  const pathRoute = decodeURIComponent(pathname.replace(/^\/api\/?/, ''));
  const queryRoute = Array.isArray(req.query?.route)
    ? req.query.route.join('/')
    : String(req.query?.route || '');
  const route = queryRoute || pathRoute;
  const body = req.body === undefined || req.body === null
    ? ''
    : typeof req.body === 'string'
      ? req.body
      : JSON.stringify(req.body);

  try {
    const result = await handler({
      httpMethod: req.method,
      headers: req.headers,
      queryStringParameters: { route },
      body,
      isBase64Encoded: false,
    });

    for (const [name, value] of Object.entries(result.headers || {})) {
      res.setHeader(name, value);
    }
    return res.status(result.statusCode || 200).send(result.body || '');
  } catch (error) {
    console.error('Vercel API adapter error:', error);
    return res.status(500).json({ error: 'Internal server error.' });
  }
};