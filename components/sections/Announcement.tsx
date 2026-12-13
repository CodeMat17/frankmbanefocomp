"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { CalendarClock, Megaphone, Lock, Trophy, Mail } from "lucide-react";

// Winners Announcement, Exhibition & Symposium — 29 January 2027, WAT (UTC+1)
export const ANNOUNCEMENT_DATE = new Date("2027-01-29T00:00:00+01:00");

function getRemaining(target: Date) {
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    done: diff === 0,
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-primary/20 bg-card px-3 py-4 sm:px-6 sm:py-5 shadow-sm min-w-0">
      <div className="relative h-10 sm:h-14 overflow-hidden w-full flex justify-center">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            className="text-3xl sm:text-5xl font-black text-foreground tabular-nums leading-none block"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {String(value).padStart(2, "0")}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-1 text-[0.65rem] sm:text-xs font-bold uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
    </div>
  );
}

export default function Announcement() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const [remaining, setRemaining] = useState<ReturnType<typeof getRemaining> | null>(null);

  useEffect(() => {
    // Computed on the client only, so server and client HTML match.
    const tick = () => setRemaining(getRemaining(ANNOUNCEMENT_DATE));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  return (
    <section id="announcement" className="py-24 md:py-32 bg-background overflow-hidden">
      <div className="container-max section-padding">
        <motion.div
          ref={ref}
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.15 }}
          >
            <Megaphone className="w-3.5 h-3.5" />
            Important Notice
          </motion.div>

          <h2 className="text-4xl sm:text-5xl font-black text-foreground mb-4 leading-tight">
            Winners Announcement Rescheduled
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto mb-3">
            Due to technical reasons, the announcement of the winners — originally planned for
            November / December 2026 — has been moved to{" "}
            <strong className="text-foreground">Friday, January 29, 2027</strong>.
          </p>
          <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto mb-10">
            The winners announcement, exhibition of shortlisted work and symposium will all take
            place on this date at Godfrey Okoye University, Enugu. We thank all participants for
            their patience.
          </p>

          {/* Countdown */}
          <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-xl mx-auto mb-10">
            {remaining ? (
              <>
                <CountdownUnit value={remaining.days} label="Days" />
                <CountdownUnit value={remaining.hours} label="Hours" />
                <CountdownUnit value={remaining.minutes} label="Mins" />
                <CountdownUnit value={remaining.seconds} label="Secs" />
              </>
            ) : (
              ["Days", "Hours", "Mins", "Secs"].map((l) => (
                <div key={l} className="h-19 sm:h-26 rounded-2xl border border-primary/20 bg-card animate-pulse" />
              ))
            )}
          </div>

          {/* Status cards */}
          <motion.div
            className="grid sm:grid-cols-3 gap-4 text-left"
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={{ visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } } }}
          >
            {[
              {
                icon: Lock,
                title: "Submissions Closed",
                body: "Registration and the submission portal are now closed. No further entries can be accepted.",
              },
              {
                icon: Trophy,
                title: "Results Under Wraps",
                body: "Final results remain confidential and will be revealed only on the day of the announcement.",
              },
              {
                icon: CalendarClock,
                title: "January 29, 2027",
                body: "Winners announcement, exhibition and symposium — all in one day at Godfrey Okoye University.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <motion.div
                key={title}
                className="p-5 rounded-2xl border border-border bg-card hover:border-primary/40 hover:shadow-md transition-all"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
                }}
                whileHover={{ y: -4 }}
              >
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <p className="font-bold text-foreground text-sm mb-1">{title}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
              </motion.div>
            ))}
          </motion.div>

          <p className="mt-10 text-sm text-muted-foreground flex items-center justify-center gap-2 flex-wrap">
            <Mail className="w-4 h-4 text-primary" />
            Questions? Contact{" "}
            <a href="mailto:dicom@gouni.edu.ng" className="text-primary underline underline-offset-2">
              dicom@gouni.edu.ng
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
