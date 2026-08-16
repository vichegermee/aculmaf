"use client";

import { useEffect, useRef, useState } from "react";

type ModalState = "closed" | "attente" | "succes" | "erreur";
type Operator = "orange" | "mtn";

export default function DonForm() {
  const [amount, setAmount] = useState("");
  const [operator, setOperator] = useState<Operator>("orange");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [modalState, setModalState] = useState<ModalState>("closed");
  const [paymentUrl, setPaymentUrl] = useState("");
  const [modalErrorMessage, setModalErrorMessage] = useState("");

  const pollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pollDeadlineRef = useRef<number>(0);
  const currentRefRef = useRef<string | null>(null);

  function stopPolling() {
    if (pollTimerRef.current) {
      clearTimeout(pollTimerRef.current);
      pollTimerRef.current = null;
    }
  }

  useEffect(() => stopPolling, []);

  function checkStatus() {
    const ref = currentRefRef.current;
    if (!ref) return;
    fetch("/api/dons/statut?ref=" + encodeURIComponent(ref))
      .then((r) => r.json())
      .then((data) => {
        if (data.status === "success") {
          setModalState("succes");
          stopPolling();
          return;
        }
        if (data.status === "failed") {
          setModalErrorMessage(
            "Le paiement a échoué. Vérifiez votre solde ou votre connexion réseau, puis réessayez."
          );
          setModalState("erreur");
          stopPolling();
          return;
        }
        if (data.status === "cancelled") {
          setModalErrorMessage("Le paiement a été annulé.");
          setModalState("erreur");
          stopPolling();
          return;
        }
        if (Date.now() > pollDeadlineRef.current) {
          setModalErrorMessage(
            "Nous n'avons pas reçu de confirmation. Si le montant a été débité, contactez-nous — sinon, réessayez."
          );
          setModalState("erreur");
          stopPolling();
          return;
        }
        pollTimerRef.current = setTimeout(checkStatus, 4000);
      })
      .catch(() => {
        if (Date.now() > pollDeadlineRef.current) {
          setModalErrorMessage(
            "Une erreur est survenue pendant la vérification du paiement. Réessayez."
          );
          setModalState("erreur");
          stopPolling();
          return;
        }
        pollTimerRef.current = setTimeout(checkStatus, 4000);
      });
  }

  function startPolling(ref: string) {
    currentRefRef.current = ref;
    pollDeadlineRef.current = Date.now() + 5 * 60 * 1000;
    checkStatus();
  }

  function submitDonation() {
    setSubmitting(true);
    fetch("/api/dons/initier", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: Number(amount), operator, phone, name }),
    })
      .then((r) => r.json().then((data) => ({ ok: r.ok, data })))
      .then((result) => {
        setSubmitting(false);
        if (!result.ok || !result.data.success) {
          setFormError(
            result.data?.message ||
              "Impossible de lancer le paiement. Réessayez dans un instant."
          );
          return;
        }
        setPaymentUrl(result.data.paymentUrl);
        setModalState("attente");
        startPolling(result.data.paymentRef);
      })
      .catch(() => {
        setSubmitting(false);
        setFormError(
          "Impossible de contacter le serveur. Vérifiez votre connexion et réessayez."
        );
      });
  }

  function attemptSubmit() {
    setFormError("");

    const amountNumber = Number(amount);
    if (!amountNumber || amountNumber < 100) {
      setFormError("Merci d'indiquer un montant d'au moins 100 FCFA.");
      return;
    }
    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 9) {
      setFormError("Merci d'indiquer un numéro de téléphone camerounais valide.");
      return;
    }

    submitDonation();
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    attemptSubmit();
  }

  function closeModal() {
    setModalState("closed");
    setPaymentUrl("");
    stopPolling();
  }

  function handleRetry() {
    closeModal();
    attemptSubmit();
  }

  function handleCloseSuccess() {
    closeModal();
    setAmount("");
    setOperator("orange");
    setPhone("");
    setName("");
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        style={{ display: "grid", gap: "20px", maxWidth: "480px" }}
        noValidate
      >
        <div className="field">
          <label htmlFor="don-montant">Montant du don (FCFA)</label>
          <input
            className="input"
            id="don-montant"
            name="amount"
            type="number"
            min={100}
            step={50}
            placeholder="5000"
            required
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Moyen de paiement</label>
          <div style={{ display: "grid", gap: "10px", marginTop: "6px" }}>
            <label className="radio">
              <input
                type="radio"
                name="operator"
                value="orange"
                checked={operator === "orange"}
                onChange={() => setOperator("orange")}
              />
              <span className="dot" />
              Orange Money
            </label>
            <label className="radio">
              <input
                type="radio"
                name="operator"
                value="mtn"
                checked={operator === "mtn"}
                onChange={() => setOperator("mtn")}
              />
              <span className="dot" />
              MTN Mobile Money
            </label>
          </div>
        </div>

        <div className="field">
          <label htmlFor="don-phone">Numéro de téléphone</label>
          <input
            className="input"
            id="don-phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            placeholder="6XX XXX XXX"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="don-nom">Nom complet (facultatif)</label>
          <input
            className="input"
            id="don-nom"
            name="name"
            placeholder="Votre nom"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {formError && (
          <div
            role="alert"
            style={{
              fontSize: "14px",
              color: "var(--color-accent-800)",
              background: "var(--color-accent-100)",
              borderRadius: "var(--radius-md)",
              padding: "12px 16px",
            }}
          >
            {formError}
          </div>
        )}

        <button
          type="submit"
          className="btn btn-primary btn-block"
          disabled={submitting}
        >
          {submitting ? "Envoi en cours…" : "Faire le don"}
        </button>
      </form>

      <div
        className="dialog-backdrop"
        style={{ display: modalState === "closed" ? "none" : "grid" }}
      >
        <div
          className="dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="don-modal-title"
          style={{ width: "min(520px, 100%)" }}
        >
          {modalState === "attente" && (
            <div>
              <p id="don-modal-title" className="dialog-title">
                Confirmez le paiement sur votre téléphone
              </p>
              <p className="dialog-body" style={{ marginBottom: "16px" }}>
                Une notification a été envoyée au numéro indiqué. Validez-la
                avec votre code habituel pour finaliser votre don.
              </p>
              <div
                style={{
                  borderRadius: "var(--radius-md)",
                  overflow: "hidden",
                  border: "1px solid var(--color-divider)",
                  background: "#fff",
                }}
              >
                <iframe
                  title="Paiement Monetbil"
                  src={paymentUrl}
                  style={{
                    width: "100%",
                    height: "420px",
                    border: 0,
                    display: "block",
                  }}
                />
              </div>
              <div className="dialog-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={closeModal}
                >
                  Annuler
                </button>
              </div>
            </div>
          )}

          {modalState === "succes" && (
            <div style={{ textAlign: "center", padding: "12px" }}>
              <p className="dialog-title" style={{ fontSize: "22px" }}>
                Merci pour votre don !
              </p>
              <p className="dialog-body" style={{ marginBottom: "20px" }}>
                Votre paiement a été confirmé. Grâce à votre soutien,
                l&apos;ACULMAF poursuit la sauvegarde du patrimoine Mafa et
                l&apos;organisation du FIAMA 2026.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleCloseSuccess}
              >
                Fermer
              </button>
            </div>
          )}

          {modalState === "erreur" && (
            <div style={{ textAlign: "center", padding: "12px" }}>
              <p className="dialog-title" style={{ fontSize: "22px" }}>
                Le paiement n&apos;a pas abouti
              </p>
              <p className="dialog-body" style={{ marginBottom: "20px" }}>
                {modalErrorMessage}
              </p>
              <div
                className="dialog-actions"
                style={{ justifyContent: "center" }}
              >
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={closeModal}
                >
                  Fermer
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleRetry}
                >
                  Réessayer
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
