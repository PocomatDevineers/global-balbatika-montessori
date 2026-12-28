"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Send, CheckCircle2 } from "lucide-react";
import { Form } from "../ui/Form";
import { Input } from "../ui/input";
import { Select } from "../ui/Select";
import { TextArea } from "../ui/textarea";
import { Button } from "../ui/Button";

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setMessage("");
    setSuccess(false);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = Object.fromEntries(formData.entries());

    // Add your submission logic here (e.g. fetch to API route)
    // Example:
    // try {
    //   const res = await fetch("/api/contact", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify(payload),
    //   });
    //   if (!res.ok) throw new Error("Failed to send message");
    //   setSuccess(true);
    //   setMessage("Thank you! Your message has been sent successfully.");
    //   form.reset();
    // } catch {
    //   setSuccess(false);
    //   setMessage("Something went wrong. Please try again later.");
    // } finally {
    //   setLoading(false);
    // }
  }

  return (
    <Form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          name="name"
          label="Your Name"
          placeholder="Enter your full name"
          autoComplete="name"
          required
          minLength={2}
          maxLength={100}
        />

        <Input
          name="email"
          type="email"
          label="Email Address"
          placeholder="you@example.com"
          autoComplete="email"
          required
          maxLength={254}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          name="phone"
          type="tel"
          label="Phone Number"
          placeholder="Your contact number"
          autoComplete="tel"
          maxLength={20}
        />

        <Select
          name="subject"
          label="How Can We Help?"
          options={[
            { label: "Admission Inquiry", value: "Admission Inquiry" },
            { label: "School Information", value: "School Information" },
            { label: "General Inquiry", value: "General Inquiry" },
            { label: "Other", value: "Other" },
          ]}
          required
        />
      </div>

      <TextArea
        name="message"
        label="Your Message"
        placeholder="Write your message here..."
        required
        minLength={10}
        maxLength={3000}
      />

      {message && (
        <div
          role="status"
          aria-live="polite"
          className="cartoon-border rounded-2xl p-4 text-sm font-bold"
          style={
            success
              ? {
                  background: "var(--surface-green)",
                  color: "var(--foreground)",
                }
              : {
                  background: "var(--surface)",
                  color: "var(--primary)",
                }
          }
        >
          {success && (
            <CheckCircle2
              className="mr-2 inline text-[var(--accent-dark)]"
              size={17}
            />
          )}
          {message}
        </div>
      )}

      <Button type="submit" disabled={loading} className="w-full sm:w-auto">
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Send Message
            <Send size={17} />
          </>
        )}
      </Button>
    </Form>
  );
}