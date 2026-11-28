"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body = `Hi Sajal,\n\n${message.trim()}\n\n— ${name.trim()}`;
    const mailtoUrl = `mailto:onlyy.sajal@gmail.com?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    setStatus("Opening your email app...");
    setTimeout(() => setStatus(""), 3000);
  };

  return (
    <form className="glass-card contact-form" onSubmit={handleSubmit}>
      <h3>Send a Quick Message</h3>
      <p className="muted-text">
        Questions about coding, AI, web projects, or collaborations? Send an email directly.
      </p>

      <div className="form-row">
        <label htmlFor="senderName">Your Name</label>
        <input
          id="senderName"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          required
        />
      </div>

      <div className="form-row">
        <label htmlFor="messageSubject">Subject</label>
        <input
          id="messageSubject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Programming / AI / Collaboration"
          required
        />
      </div>

      <div className="form-row">
        <label htmlFor="messageBody">Message</label>
        <textarea
          id="messageBody"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message for Sajal..."
          required
        />
      </div>

      <div className="form-actions">
        <button className="btn btn-primary" type="submit">
          Open in Email App
        </button>
        {status && <span className="status-feedback">{status}</span>}
      </div>
    </form>
  );
}
