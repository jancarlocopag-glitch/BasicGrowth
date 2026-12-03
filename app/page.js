"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useApp } from "@/lib/app-context";

const MESSAGES = {
  "auth/invalid-credential": "Wrong email or password.",
  "auth/invalid-email": "Enter a valid email.",
  "auth/email-already-in-use": "That email is already registered.",
  "auth/weak-password": "Password must be at least 6 characters.",
  "auth/too-many-requests": "Too many tries. Wait a bit and try again.",
};

export default function AuthPage() {
  const router = useRouter();
  const { user, ready } = useApp();
  const [mode, setMode] = useState("signin");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (ready && user) router.replace("/home");
  }, [ready, user, router]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    if (!form.email || !form.password || (mode === "signup" && !form.name)) {
      setError("Fill in all fields to continue.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      if (mode === "signup") {
        const c = await createUserWithEmailAndPassword(auth, form.email, form.password);
        await updateProfile(c.user, { displayName: form.name.trim() });
      } else {
        await signInWithEmailAndPassword(auth, form.email, form.password);
      }
      router.push("/home");
    } catch (err) {
      setError(MESSAGES[err.code] || "Something went wrong. Try again.");
    }
    setBusy(false);
  }

  return (
    <main className="auth">
      <section className="auth-logo">
        <img src="/logo.png" alt="Basic Growth: Build Strength. Grow Better." />
      </section>
      <section className="auth-form-wrap">
        <form className="auth-form" onSubmit={submit} noValidate>
          <div className="tabs" role="tablist">
            <button type="button" role="tab" className="tab" aria-selected={mode === "signin"} onClick={() => { setMode("signin"); setError(""); }}>Sign in</button>
            <button type="button" role="tab" className="tab" aria-selected={mode === "signup"} onClick={() => { setMode("signup"); setError(""); }}>Sign up</button>
          </div>
          {mode === "signup" && (
            <input className="field" placeholder="Name" value={form.name} onChange={set("name")} autoComplete="name" />
          )}
          <input className="field" type="email" placeholder="Email" value={form.email} onChange={set("email")} autoComplete="email" />
          <input className="field" type="password" placeholder="Password" value={form.password} onChange={set("password")} autoComplete={mode === "signin" ? "current-password" : "new-password"} />
          <p className="error" role="alert">{error}</p>
          <button className="btn-primary" type="submit" disabled={busy}>{mode === "signin" ? "Log in" : "Create account"}</button>
        </form>
      </section>
    </main>
  );
}
