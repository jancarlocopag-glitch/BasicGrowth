"use client";
import Header from "@/components/Header";
import { useRequireAuth } from "@/lib/app-context";

export default function About() {
  const { user, ready } = useRequireAuth();
  if (!ready || !user) return null;
  return (
    <>
      <Header />
      <section className="about">
        <h2>About Basic Growth</h2>
        <p>Basic Growth helps you train with a plan. Build strength, grow better: that’s the idea behind everything here.</p>
        <p>Start on the Home page. Tap a muscle on the body, see which exercises to do and how many sets and reps, then add them to your schedule.</p>
        <p>Use the Calendar to plan each week. Open any day to add workouts, remove them, or mark it as a rest day so you recover as well as you train.</p>
      </section>
    </>
  );
}
