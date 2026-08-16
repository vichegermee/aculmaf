// Envoie le formulaire de contact par e-mail via Resend, côté serveur
// uniquement. RESEND_API_KEY ne quitte jamais ce fichier.
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

interface ContactBody {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  subject?: unknown;
  message?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY manquant");
    return NextResponse.json(
      {
        success: false,
        message:
          "L'envoi de message est momentanément indisponible. Merci de réessayer plus tard ou de nous appeler directement.",
      },
      { status: 500 }
    );
  }

  let body: ContactBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Requête invalide." },
      { status: 400 }
    );
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const subject = String(body.subject ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      {
        success: false,
        message: "Merci de renseigner votre nom, votre e-mail et votre message.",
      },
      { status: 400 }
    );
  }
  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { success: false, message: "Merci d'indiquer une adresse e-mail valide." },
      { status: 400 }
    );
  }

  const resend = new Resend(apiKey);
  const toEmail = process.env.CONTACT_TO_EMAIL || "viche.germee@gmail.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "ACULMAF <onboarding@resend.dev>";

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: subject || `Message depuis le site ACULMAF de ${name}`,
      text: `Nom : ${name}\nE-mail : ${email}\nTéléphone : ${phone || "—"}\n\n${message}`,
    });

    if (error) {
      console.error("[contact] erreur Resend", error);
      return NextResponse.json(
        {
          success: false,
          message:
            "Impossible d'envoyer votre message pour le moment. Réessayez ou contactez-nous par téléphone.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[contact] erreur réseau vers Resend", err);
    return NextResponse.json(
      {
        success: false,
        message:
          "Impossible d'envoyer votre message pour le moment. Réessayez ou contactez-nous par téléphone.",
      },
      { status: 502 }
    );
  }
}
