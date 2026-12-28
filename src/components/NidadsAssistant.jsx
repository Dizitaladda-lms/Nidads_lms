"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Send, X, ArrowUpRight } from "lucide-react";
import {
  QUICK_PROMPTS,
  WELCOME_MESSAGE,
  getAssistantReply,
} from "@/lib/nidads-assistant-kb";
import styles from "./NidadsAssistant.module.css";

const AUTO_OPEN_DELAY_MS = 60 * 1000; // 1 minute
const DISMISS_KEY = "nidads_assistant_dismissed";

export default function NidadsAssistant() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState("en"); // Default: English
  const [messages, setMessages] = useState(() => [
    {
      id: "welcome-1",
      role: "bot",
      ...WELCOME_MESSAGE.en,
    },
  ]);
  const [input, setInput] = useState("");
  const [showDemoForm, setShowDemoForm] = useState(true);
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadCourse, setLeadCourse] = useState("Diploma in Data Science & AI");
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadStatus, setLeadStatus] = useState("");

  const messagesEndRef = useRef(null);
  const hasInteractedRef = useRef(false);

  // Hide on admin & internal video portal pages
  const isHiddenRoute =
    pathname?.startsWith("/admin") || pathname?.startsWith("/video-portal");

  // Auto-open after 5 minutes on the website unless user already opened or dismissed it
  useEffect(() => {
    if (isHiddenRoute) return;
    try {
      if (sessionStorage.getItem(DISMISS_KEY) === "1") return;
    } catch {
      // ignore storage access issues
    }

    const timer = window.setTimeout(() => {
      if (!hasInteractedRef.current) {
        setIsOpen(true);
      }
    }, AUTO_OPEN_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [isHiddenRoute]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, showDemoForm]);

  if (isHiddenRoute) return null;

  const handleOpen = () => {
    hasInteractedRef.current = true;
    setIsOpen(true);
  };

  const handleClose = () => {
    hasInteractedRef.current = true;
    setIsOpen(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // ignore
    }
  };

  const handleLanguageSwitch = (nextLang) => {
    if (nextLang === lang) return;
    setLang(nextLang);
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === "welcome-1") {
        return [{ id: "welcome-1", role: "bot", ...WELCOME_MESSAGE[nextLang] }];
      }
      return [
        ...prev,
        {
          id: `lang-${Date.now()}`,
          role: "bot",
          text:
            nextLang === "hi"
              ? "Language Hindi par switch ho gayi hai. Ab aap Hindi ya Hinglish mein pooch sakte hain!"
              : "Switched to English. Feel free to ask anything about our Diploma programs, fees, or placements!",
        },
      ];
    });
  };

  const sendMessage = (textToSend) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed) return;

    hasInteractedRef.current = true;
    const userMsg = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    const reply = getAssistantReply(trimmed, lang);
    if (reply.lang && reply.lang !== lang) {
      setLang(reply.lang);
    }

    const botMsg = {
      id: `bot-${Date.now() + 1}`,
      role: "bot",
      text: reply.text,
      cta: reply.cta,
      secondaryCta: reply.secondaryCta,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");

    if (/demo|counsell|callback|call me|book/i.test(trimmed)) {
      setShowDemoForm(true);
    }
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    const cleanName = leadName.trim();
    const digits = leadPhone.replace(/\D/g, "");
    if (!cleanName || digits.length < 10) {
      setLeadStatus(
        lang === "hi"
          ? "Kripya valid naam aur 10-digit mobile number daalein."
          : "Please enter a valid name and 10-digit phone number."
      );
      return;
    }

    setLeadSubmitting(true);
    setLeadStatus("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          mobile: digits,
          phone: digits,
          course: leadCourse || "Diploma in Data Science & AI",
          source: "nidads_assistance Chatbot",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.success === false) {
        throw new Error(data?.error || "Unable to submit right now.");
      }

      setShowDemoForm(false);
      setLeadName("");
      setLeadPhone("");
      setMessages((prev) => [
        ...prev,
        {
          id: `lead-ok-${Date.now()}`,
          role: "bot",
          text:
            lang === "hi"
              ? `Dhanyavaad ${cleanName}! Aapki free demo & Diploma counselling request submit ho gayi hai. Humare counsellor jald hi aapko call karenge.`
              : `Thank you ${cleanName}! Your free demo & Diploma counselling request is confirmed. Our advisor will call you shortly.`,
          cta: {
            label:
              lang === "hi"
                ? "Diploma Syllabus Dekhein"
                : "Explore Diploma Syllabus",
            href: "/course/diploma-in-data-science-and-ai",
          },
        },
      ]);
    } catch (err) {
      setLeadStatus(err.message || "Something went wrong.");
    } finally {
      setLeadSubmitting(false);
    }
  };

  if (!isOpen) {
    return (
      <div className={styles.launcherWrap}>
        <button
          type="button"
          className={styles.launcherBtn}
          onClick={handleOpen}
          aria-label="Open nidads_assistance chat"
          title="nidads_assistance"
        >
          <img
            src="/images/nidads-bot.svg"
            alt="nidads_assistance"
            className={styles.launcherBotImg}
            width={60}
            height={60}
          />
          <span className={styles.launcherOnlineDot} aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <aside
      className={styles.chatWindow}
      role="dialog"
      aria-label="nidads_assistance Career Advisor"
    >
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.brandGroup}>
          <div className={styles.botAvatar} aria-hidden="true">
            <img
              src="/images/nidads-bot.svg"
              alt=""
              width={34}
              height={34}
              style={{ borderRadius: "10px", display: "block" }}
            />
          </div>
          <div className={styles.brandText}>
            <p className={styles.brandName}>
              <span>nidads_assistance</span>
              <span className={styles.onlineDot} aria-hidden="true" />
            </p>
            <p className={styles.brandSub}>
              {lang === "hi"
                ? "Diploma & Career Advisor • Online"
                : "Diploma & Career Advisor • Online"}
            </p>
          </div>
        </div>

        <div className={styles.headerActions}>
          <div className={styles.langToggle} role="group" aria-label="Chat language">
            <button
              type="button"
              className={`${styles.langBtn} ${lang === "en" ? styles.langBtnActive : ""}`}
              onClick={() => handleLanguageSwitch("en")}
            >
              EN
            </button>
            <button
              type="button"
              className={`${styles.langBtn} ${lang === "hi" ? styles.langBtnActive : ""}`}
              onClick={() => handleLanguageSwitch("hi")}
            >
              HI
            </button>
          </div>

          <button
            type="button"
            className={styles.closeBtn}
            onClick={handleClose}
            aria-label="Close nidads_assistance"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Messages */}
      <div className={styles.messages}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`${styles.msgRow} ${
              msg.role === "user" ? styles.msgUser : styles.msgBot
            }`}
          >
            <div
              className={`${styles.bubble} ${
                msg.role === "user" ? styles.bubbleUser : styles.bubbleBot
              }`}
            >
              {msg.text}
            </div>

            {msg.role === "bot" && (msg.cta || msg.secondaryCta) ? (
              <div className={styles.ctaGroup}>
                {msg.cta ? (
                  <Link href={msg.cta.href} className={styles.ctaLink}>
                    <span>{msg.cta.label}</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                ) : null}
                {msg.secondaryCta ? (
                  <Link href={msg.secondaryCta.href} className={styles.ctaLink}>
                    <span>{msg.secondaryCta.label}</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                ) : null}
              </div>
            ) : null}
          </div>
        ))}

        {showDemoForm ? (
          <form className={styles.leadCard} onSubmit={handleLeadSubmit}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
              <p className={styles.leadTitle}>
                {lang === "hi"
                  ? "Free Demo & Diploma Counselling:"
                  : "Get Free Demo & Diploma Counselling:"}
              </p>
              <button
                type="button"
                onClick={() => setShowDemoForm(false)}
                aria-label="Hide form"
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#64748b",
                  fontSize: "0.72rem",
                  cursor: "pointer",
                  padding: "2px 4px",
                }}
              >
                Hide
              </button>
            </div>
            <input
              type="text"
              className={styles.leadInput}
              placeholder={lang === "hi" ? "Aapka Naam" : "Your Name"}
              value={leadName}
              onChange={(e) => setLeadName(e.target.value)}
              required
            />
            <input
              type="tel"
              className={styles.leadInput}
              placeholder={lang === "hi" ? "10-digit Mobile Number" : "10-digit Phone Number"}
              value={leadPhone}
              onChange={(e) => setLeadPhone(e.target.value)}
              required
            />
            <select
              className={styles.leadInput}
              value={leadCourse}
              onChange={(e) => setLeadCourse(e.target.value)}
              aria-label="Select Program"
            >
              <option value="Diploma in Data Science & AI">Diploma in Data Science &amp; AI (12 Months)</option>
              <option value="Diploma in Data Analytics & AI">Diploma in Data Analytics &amp; AI (12 Months)</option>
              <option value="Advanced Certification in Data Science & AI">Advanced Certification (6 Months)</option>
              <option value="Degree / PG Program in AI">Degree / PG Program in AI</option>
            </select>
            {leadStatus ? (
              <span style={{ fontSize: "0.72rem", color: "#dc2626" }}>{leadStatus}</span>
            ) : null}
            <button
              type="submit"
              className={styles.leadSubmitBtn}
              disabled={leadSubmitting}
            >
              {leadSubmitting
                ? "Submitting..."
                : lang === "hi"
                ? "Free Demo Book Karein"
                : "Book Free Demo"}
            </button>
          </form>
        ) : null}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts */}
      <div className={styles.quickBar} aria-label="Quick questions">
        {QUICK_PROMPTS[lang].map((prompt) => (
          <button
            key={prompt}
            type="button"
            className={styles.quickChip}
            onClick={() => sendMessage(prompt)}
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input */}
      <form
        className={styles.inputBar}
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
      >
        <input
          type="text"
          className={styles.textInput}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            lang === "hi"
              ? "Diploma, fees ya placement poochein..."
              : "Ask about Diploma, fees, or placements..."
          }
          aria-label="Type your message"
        />
        <button
          type="submit"
          className={styles.sendBtn}
          disabled={!input.trim()}
          aria-label="Send message"
        >
          <Send size={15} aria-hidden="true" />
        </button>
      </form>
    </aside>
  );
}
