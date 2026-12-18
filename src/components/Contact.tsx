import { useState, type FormEvent } from "react";

const FORM_ID = import.meta.env.VITE_FORMSPREE_ID;

type Status = "idle" | "sending" | "sent" | "error";

function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const configured = Boolean(FORM_ID) && FORM_ID !== "your-form-id";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!configured) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");

    try {
      const response = await fetch(`https://formspree.io/f/${FORM_ID}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Get in touch</h2>
      <p>Have a question, a custom order in mind or an idea for a collaboration? I’d love to hear from you.</p>

      {!configured ? <a href="https://www.instagram.com/vivaria.art" target="_blank" rel="noopener noreferrer">Message me on Instagram ↗</a> : status === "sent" ? (
        <p role="status">
          Thanks for reaching out! I'll get back to you soon.
        </p>
      ) : (
        <form className="artist-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label className="artist-message">
            Message
            <textarea name="message" rows={4} required />
          </label>
          <button
            className="btn-primary"
            type="submit"
            disabled={!configured || status === "sending"}
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>

          {status === "error" && (
            <p role="alert">
              Something went wrong sending that — please try again, or reach out
              on Instagram instead.
            </p>
          )}
        </form>
      )}
    </section>
  );
}

export default Contact;
