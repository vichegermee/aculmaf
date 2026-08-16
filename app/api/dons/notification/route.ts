// Webhook server-to-server appelé par Monetbil (notify_url) quand un paiement
// change d'état. Sert de journal d'audit ; la confirmation affichée au
// donateur vient du sondage de /api/dons/statut (voir components/DonForm.tsx).
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

function verifySignature(secret: string, params: Record<string, string>): boolean {
  if (!params.sign) return false;
  const { sign, ...rest } = params;
  const concatenated = Object.keys(rest)
    .sort()
    .map((key) => rest[key])
    .join("");
  const expected = crypto.createHash("md5").update(secret + concatenated).digest("hex");
  return expected === sign;
}

export async function POST(req: NextRequest) {
  const secret = process.env.MONETBIL_SERVICE_SECRET;

  const contentType = req.headers.get("content-type") || "";
  const params: Record<string, string> = {};
  if (contentType.includes("application/json")) {
    const json = await req.json();
    for (const [key, value] of Object.entries(json)) {
      params[key] = String(value);
    }
  } else {
    const formData = await req.formData();
    formData.forEach((value, key) => {
      params[key] = String(value);
    });
  }

  if (secret && !verifySignature(secret, params)) {
    console.warn("[dons/notification] signature invalide, notification ignorée", params);
    return new NextResponse(null, { status: 400 });
  }

  console.log("[dons/notification] paiement reçu", {
    payment_ref: params.payment_ref,
    status: params.status,
    amount: params.amount,
    phone: params.phone,
  });

  return new NextResponse(null, { status: 200 });
}
