// Verifies the Supabase access token on every protected request.
// 1. Try the project JWKS (RS256 / ES256).
// 2. If the project signs with a legacy shared secret (HS256, no matching
//    JWKS key), fall back to supabase.auth.getUser(token).
// On success sets req.userId and req.token. On failure: 401.
const jwt = require('jsonwebtoken');
const jwksClient = require('jwks-rsa');
const { publicClient } = require('../lib/supabase');

const jwks = jwksClient({
  jwksUri: `${process.env.SUPABASE_URL}/auth/v1/.well-known/jwks.json`,
  cache: true,
  cacheMaxAge: 10 * 60 * 1000,
});

function unauthorized(res) {
  return res.status(401).json({ error: 'unauthorized', message: 'Sign in required.' });
}

async function verifyWithJwks(token, header) {
  if (!['RS256', 'ES256'].includes(header.alg) || !header.kid) return null;
  const key = await jwks.getSigningKey(header.kid);
  const payload = jwt.verify(token, key.getPublicKey(), { algorithms: ['RS256', 'ES256'] });
  return payload.sub || null;
}

async function verifyWithSupabase(token) {
  const { data, error } = await publicClient().auth.getUser(token);
  if (error || !data || !data.user) return null;
  return data.user.id;
}

async function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (!match) return unauthorized(res);
  const token = match[1].trim();

  const decoded = jwt.decode(token, { complete: true });
  if (!decoded) return unauthorized(res);

  let userId = null;
  try {
    userId = await verifyWithJwks(token, decoded.header);
  } catch (err) {
    // Signature / expiry failure on an asymmetric token: reject outright.
    if (err.name === 'TokenExpiredError' || err.name === 'JsonWebTokenError') {
      return unauthorized(res);
    }
    userId = null; // e.g. key not found in JWKS: try the fallback below
  }

  if (!userId) {
    try {
      userId = await verifyWithSupabase(token);
    } catch (err) {
      userId = null;
    }
  }

  if (!userId) return unauthorized(res);
  req.userId = userId;
  req.token = token;
  next();
}

module.exports = { requireAuth };
