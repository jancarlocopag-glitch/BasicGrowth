"use client";
import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import Header from "@/components/Header";
import { useRequireAuth } from "@/lib/app-context";
import { db } from "@/lib/firebase";

const MAX = 500;

export default function About() {
  const { user, ready } = useRequireAuth();
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState({ text: "", ok: false });
  const [sending, setSending] = useState(false);
  if (!ready || !user) return null;

  async function submit(e) {
    e.preventDefault();
    const text = message.trim();
    if (!text) return setStatus({ text: "Write a suggestion before sending.", ok: false });
    setSending(true);
    try {
      // Firestore: feedback/{id} = { message, uid, name, createdAt }
      await addDoc(collection(db, "feedback"), {
        message: text,
        uid: user.uid,
        name: user.displayName || user.email || "User",
        createdAt: serverTimestamp(),
      });
      setMessage("");
      setStatus({ text: "Thanks! Your suggestion was sent.", ok: true });
    } catch {
      setStatus({ text: "Couldn’t send your suggestion. Try again.", ok: false });
    }
    setSending(false);
  }

  return (
    <>
      <Header />
      <section className="about">
        <h2>About Basic Growth</h2>
        <p>Basic Growth helps you train with a plan. Build strength, grow better: that’s the idea behind everything here.</p>
        <p>Start on the Home page. Tap a muscle on the body, see which exercises to do and how many sets and reps, then add them to your schedule.</p>
        <p>Use the Calendar to plan each week. Open any day to add workouts, remove them, or mark it as a rest day so you recover as well as you train.</p>

        <form className="feedback" onSubmit={submit}>
          <h3>Suggestions for the website</h3>
          <label htmlFor="fb" className="sub">What should we improve or add?</label>
          <textarea
            id="fb"
            rows={5}
            maxLength={MAX}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your suggestion here..."
          />
          <div className="fb-row">
            <small>{message.length}/{MAX}</small>
            <button type="submit" disabled={sending}>{sending ? "Sending..." : "Send feedback"}</button>
          </div>
          {status.text && <p role="status" className={status.ok ? "fb-ok" : "fb-err"}>{status.text}</p>}
        </form>
      </section>
    </>
  );
}
