// Interroge Monetbil pour connaître l'état d'un don en cours (le navigateur
// n'appelle jamais Monetbil directement). Le front-end sonde cet endpoint
// pendant que le donateur confirme sur son téléphone.
//
// NOTE : la forme exacte de la réponse de checkPayment n'a pas pu être
// vérifiée en direct faute de clés de test au moment de l'écriture de ce
// fichier. normalizeStatus() couvre les formats documentés par le SDK
// officiel (code 1/7 = succès, 0/8 = échec, -1/9 = annulé, objet ou
// tableau) ; à confirmer avec de vraies clés et ajuster si besoin.
module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    res.status(405).json({ success: false, message: 'Méthode non autorisée.' });
    return;
  }

  const paymentRef = req.query.ref;
  if (!paymentRef) {
    res.status(400).json({ success: false, message: 'Référence de paiement manquante.' });
    return;
  }

  try {
    const monetbilRes = await fetch('https://api.monetbil.com/payment/v1/checkPayment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ paymentId: paymentRef }).toString(),
    });
    const data = await monetbilRes.json();
    res.status(200).json({ success: true, status: normalizeStatus(data) });
  } catch (err) {
    console.error('[dons/statut] erreur réseau vers Monetbil', err);
    // Erreur transitoire : on reste "pending" pour que le client continue de sonder
    // plutôt que d'afficher un échec définitif à tort.
    res.status(200).json({ success: true, status: 'pending' });
  }
};

function normalizeStatus(data) {
  let code = data;
  if (Array.isArray(data)) code = data[0];
  else if (data && typeof data === 'object') code = data.status ?? data.payment_status ?? data.message;

  const codeStr = String(code).toLowerCase();
  if (['1', '7', 'success', 'true'].includes(codeStr)) return 'success';
  if (['-1', '9', 'cancelled', 'canceled'].includes(codeStr)) return 'cancelled';
  if (['0', '8', 'failed', 'fail', 'false'].includes(codeStr)) return 'failed';
  return 'pending';
}
