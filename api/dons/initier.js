// Démarre un don Orange Money / MTN Mobile Money via l'API Widget Monetbil v2.1.
// La clé de service ne quitte jamais ce fichier serveur : elle vient de
// process.env.MONETBIL_SERVICE_KEY (jamais du navigateur).
const crypto = require('crypto');

const OPERATOR_CODES = {
  orange: 'CM_ORANGEMONEY',
  mtn: 'CM_MTNMOBILEMONEY',
};

function normalizePhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.startsWith('237') && digits.length === 12) return digits;
  if (digits.length === 9) return `237${digits}`;
  return null;
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ success: false, message: 'Méthode non autorisée.' });
    return;
  }

  const serviceKey = process.env.MONETBIL_SERVICE_KEY;
  if (!serviceKey) {
    console.error('[dons/initier] MONETBIL_SERVICE_KEY manquant');
    res.status(500).json({ success: false, message: 'Le paiement en ligne est momentanément indisponible. Merci de réessayer plus tard ou de nous contacter.' });
    return;
  }

  const { amount, operator, phone, name } = req.body || {};
  const amountNumber = Math.round(Number(amount));
  const operatorCode = OPERATOR_CODES[operator];
  const normalizedPhone = normalizePhone(phone);

  if (!Number.isFinite(amountNumber) || amountNumber < 100) {
    res.status(400).json({ success: false, message: 'Montant invalide. Le don minimum est de 100 FCFA.' });
    return;
  }
  if (!operatorCode) {
    res.status(400).json({ success: false, message: 'Merci de choisir Orange Money ou MTN Mobile Money.' });
    return;
  }
  if (!normalizedPhone) {
    res.status(400).json({ success: false, message: 'Numéro de téléphone invalide. Utilisez un numéro camerounais, ex. 6XX XXX XXX.' });
    return;
  }

  const paymentRef = `aculmaf-don-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const baseUrl = process.env.SITE_URL || `${proto}://${req.headers.host}`;

  const body = new URLSearchParams({
    amount: String(amountNumber),
    phone: normalizedPhone,
    phone_lock: 'true',
    operator: operatorCode,
    country: 'CM',
    currency: 'XAF',
    locale: 'fr',
    item_ref: 'don-aculmaf',
    payment_ref: paymentRef,
    notify_url: `${baseUrl}/api/dons/notification`,
    return_url: `${baseUrl}/dons.html?ref=${paymentRef}`,
  });
  if (name) body.append('user', String(name).slice(0, 60));

  try {
    const monetbilRes = await fetch(`https://api.monetbil.com/widget/v2.1/${serviceKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    });
    const data = await monetbilRes.json();

    if (!data || !data.success || !data.payment_url) {
      console.error('[dons/initier] réponse Monetbil inattendue', data);
      res.status(502).json({ success: false, message: "Le service de paiement n'a pas répondu correctement. Merci de réessayer." });
      return;
    }

    res.status(200).json({ success: true, paymentUrl: data.payment_url, paymentRef });
  } catch (err) {
    console.error('[dons/initier] erreur réseau vers Monetbil', err);
    res.status(502).json({ success: false, message: 'Impossible de contacter le service de paiement pour le moment. Réessayez dans un instant.' });
  }
};
