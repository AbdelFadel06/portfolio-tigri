import "server-only";

type Email = { subject: string; text: string; replyTo?: string };

/**
 * Envoie un e-mail à l'adresse privée de Stéphania par Resend. Texte brut
 * uniquement : le contenu des visiteurs n'est jamais interprété comme du HTML.
 */
export async function sendEmailToOwner({ subject, text, replyTo }: Email) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("RESEND_API_KEY or CONTACT_TO_EMAIL is missing");
    return false;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        // Tant que le domaine n'est pas vérifié, Resend impose cette adresse
        from: process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev",
        to,
        subject: subject.replace(/\s+/g, " ").slice(0, 200),
        text,
        ...(replyTo && { reply_to: replyTo }),
      }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (!response.ok) console.error("Resend refused the email", response.status);
    return response.ok;
  } catch (error) {
    console.error("Email could not be sent", error);
    return false;
  }
}
