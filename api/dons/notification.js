// Webhook server-to-server appelé par Monetbil (notify_url) quand un paiement
// change d'état. Sert de journal d'audit ; la confirmation affichée au
// donateur vient du sondage de /api/dons/statut (voir dons.html).
const crypto = require('crypto');

function verifySignature(secret, params) {
  if (!params || !params.sign) return false;
  const { sign, ...rest } = params;
  const concatenated = Object.keys(rest)
    .sort()
    .map((key) => rest[key])
    .join('');
  const expected = crypto.createHash('md5').update(secret + concatenated).digest('hex');
  return expected === sign;
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).end();
    return;
  }

  const secret = process.env.MONETBIL_SERVICE_SECRET;
  const params = req.body || {};

  if (secret && !verifySignature(secret, params)) {
    console.warn('[dons/notification] signature invalide, notification ignorée', params);
    res.status(400).end();
    return;
  }

  console.log('[dons/notification] paiement reçu', {
    payment_ref: params.payment_ref,
    status: params.status,
    amount: params.amount,
    phone: params.phone,
  });

  res.status(200).end();
};
