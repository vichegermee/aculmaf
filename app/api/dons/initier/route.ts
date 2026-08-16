// Démarre un don Orange Money / MTN Mobile Money via l'API Widget Monetbil v2.1.
// La clé de service ne quitte jamais ce fichier serveur : elle vient de
// process.env.MONETBIL_SERVICE_KEY (jamais du navigateur).
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

const OPERATOR_CODES: Record<string, string> = {
  orange: "CM_ORANGEMONEY",
  mtn: "CM_MTNMOBILEMONEY",
};

function normalizePhone(raw: unknown): string | null {
  const digits = String(raw ?? "").replace(/\D/g, "");
  if (digits.startsWith("237") && digits.length === 12) return digits;
  if (digits.length === 9) return `237${digits}`;
  return null;
}

interface InitierBody {
  amount?: unknown;
  operator?: unknown;
  phone?: unknown;
  name?: unknown;
}

export async function POST(req: NextRequest) {
  const serviceKey = process.env.MONETBIL_SERVICE_KEY;
  if (!serviceKey) {
    console.error("[dons/initier] MONETBIL_SERVICE_KEY manquant");
    return NextResponse.json(
      {
        success: false,
        message:
          "Le paiement en ligne est momentanément indisponible. Merci de réessayer plus tard ou de nous contacter.",
      },
      { status: 500 }
    );
  }

  let body: InitierBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Requête invalide." },
      { status: 400 }
    );
  }

  const amountNumber = Math.round(Number(body.amount));
  const operatorCode = OPERATOR_CODES[String(body.operator)];
  const normalizedPhone = normalizePhone(body.phone);

  if (!Number.isFinite(amountNumber) || amountNumber < 100) {
    return NextResponse.json(
      { success: false, message: "Montant invalide. Le don minimum est de 100 FCFA." },
      { status: 400 }
    );
  }
  if (!operatorCode) {
    return NextResponse.json(
      { success: false, message: "Merci de choisir Orange Money ou MTN Mobile Money." },
      { status: 400 }
    );
  }
  if (!normalizedPhone) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Numéro de téléphone invalide. Utilisez un numéro camerounais, ex. 6XX XXX XXX.",
      },
      { status: 400 }
    );
  }

  const paymentRef = `aculmaf-don-${Date.now()}-${crypto.randomBytes(4).toString("hex")}`;
  const proto = req.headers.get("x-forwarded-proto") || "https";
  const host = req.headers.get("host");
  const baseUrl = process.env.SITE_URL || `${proto}://${host}`;

  const params = new URLSearchParams({
    amount: String(amountNumber),
    phone: normalizedPhone,
    phone_lock: "true",
    operator: operatorCode,
    country: "CM",
    currency: "XAF",
    locale: "fr",
    item_ref: "don-aculmaf",
    payment_ref: paymentRef,
    notify_url: `${baseUrl}/api/dons/notification`,
    return_url: `${baseUrl}/dons?ref=${paymentRef}`,
  });
  if (body.name) params.append("user", String(body.name).slice(0, 60));

  try {
    const monetbilRes = await fetch(`https://api.monetbil.com/widget/v2.1/${serviceKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });
    const data = await monetbilRes.json();

    if (!data || !data.success || !data.payment_url) {
      console.error("[dons/initier] réponse Monetbil inattendue", data);
      return NextResponse.json(
        {
          success: false,
          message: "Le service de paiement n'a pas répondu correctement. Merci de réessayer.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      paymentUrl: data.payment_url,
      paymentRef,
    });
  } catch (err) {
    console.error("[dons/initier] erreur réseau vers Monetbil", err);
    return NextResponse.json(
      {
        success: false,
        message:
          "Impossible de contacter le service de paiement pour le moment. Réessayez dans un instant.",
      },
      { status: 502 }
    );
  }
}
