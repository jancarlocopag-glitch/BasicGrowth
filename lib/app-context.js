"use client";
// Holds the signed-in user and the schedule. Firestore layout:
// users/{uid}/days/{YYYY-MM-DD} = { rest, items: [{ m, e, s, r, done, doneAt }] }
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, doc, getDocs, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";
import { D } from "./data";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

// Use on pages that need a signed-in user; sends everyone else to the login page.
export function useRequireAuth() {
  const app = useApp();
  const router = useRouter();
  useEffect(() => {
    if (app.ready && !app.user) router.replace("/");
  }, [app.ready, app.user, router]);
  return app;
}

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [sched, setSched] = useState({});
  const [error, setError] = useState("");
  const ref = useRef({});
  ref.current = sched;

  useEffect(
    () =>
      onAuthStateChanged(auth, async (u) => {
        setUser(u);
        if (u) {
          setReady(false); // wait until the saved schedule is loaded
          try {
            const snap = await getDocs(collection(db, "users", u.uid, "days"));
            const s = {};
            snap.forEach((d) => (s[d.id] = d.data()));
            setSched(s);
          } catch {
            setError("Could not load your schedule.");
          }
        } else setSched({});
        setReady(true);
      }),
    []
  );

  const update = useCallback((date, fn) => {
    const day = ref.current[date] || { rest: false, items: [] };
    const next = fn({ ...day, items: day.items.map((i) => ({ ...i })) });
    setSched((p) => ({ ...p, [date]: next }));
    if (auth.currentUser)
      setDoc(doc(db, "users", auth.currentUser.uid, "days", date), next).catch(() =>
        setError("Could not save. Check your connection.")
      );
  }, []);

  const addExercise = (date, m, i) => {
    if (ref.current[date]?.rest) return false;
    const x = D[m].ex[i];
    update(date, (d) => ({ ...d, items: [...d.items, { m, e: x[0], s: x[1], r: x[2], done: false, doneAt: null }] }));
    return true;
  };
  const removeItem = (date, i) => update(date, (d) => ({ ...d, items: d.items.filter((_, j) => j !== i) }));
  const setRest = (date, rest) => update(date, (d) => ({ ...d, rest }));
  const toggleDone = (date, i) =>
    update(date, (d) => {
      const done = !d.items[i].done;
      d.items[i] = { ...d.items[i], done, doneAt: done ? new Date().toISOString() : null };
      return d;
    });

  return (
    <Ctx.Provider value={{ user, ready, sched, error, addExercise, removeItem, setRest, toggleDone, logout: () => signOut(auth) }}>
      {children}
      {error && (
        <div role="alert" className="app-error" onClick={() => setError("")}>{error} (click to dismiss)</div>
      )}
    </Ctx.Provider>
  );
}
