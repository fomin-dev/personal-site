"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";

type Message = { id: number; from: "bot" | "user"; text: string };
type Step = "service" | "master" | "slot" | "name" | "done";
type Item = { name: string; detail: string };

const REPLY_DELAY = 520;

/** Scripted walk-through of the demo booking bot. Nothing is sent anywhere. */
export function BotEmulator() {
  const t = useTranslations("botEmulator");
  const services = t.raw("services") as Item[];
  const masters = t.raw("masters") as Item[];
  const slots = t.raw("slots") as string[];

  const counter = useRef(2);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const log = useRef<HTMLDivElement>(null);
  const picked = useRef({ service: "", master: "", slot: "" });

  const makeMessage = (from: Message["from"], text: string): Message => ({ id: counter.current++, from, text });
  const [messages, setMessages] = useState<Message[]>(() => [
    { id: 0, from: "bot", text: t("greeting") },
    { id: 1, from: "bot", text: t("askService") },
  ]);
  const [step, setStep] = useState<Step>("service");
  const [typing, setTyping] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  useEffect(() => {
    const element = log.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollTo({ top: element.scrollHeight, behavior: reduced ? "auto" : "smooth" });
  }, [messages, typing]);

  const advance = (userText: string, botTexts: string[], next: Step) => {
    setMessages((current) => [...current, makeMessage("user", userText)]);
    setTyping(true);
    timer.current = setTimeout(() => {
      setMessages((current) => [...current, ...botTexts.map((text) => makeMessage("bot", text))]);
      setStep(next);
      setTyping(false);
    }, REPLY_DELAY);
  };

  const chooseService = (item: Item) => {
    picked.current.service = item.name;
    advance(item.name, [t("askMaster")], "master");
  };
  const chooseMaster = (item: Item) => {
    picked.current.master = item.name;
    advance(item.name, [t("askSlot")], "slot");
  };
  const chooseSlot = (slot: string) => {
    picked.current.slot = slot;
    advance(slot, [t("askName")], "name");
  };
  const submitName = (event: FormEvent) => {
    event.preventDefault();
    const value = name.trim() || t("defaultName");
    advance(
      value,
      [
        t("confirm", { name: value, service: picked.current.service, master: picked.current.master, slot: picked.current.slot }),
        t("adminNote"),
      ],
      "done",
    );
  };

  const restart = () => {
    if (timer.current) clearTimeout(timer.current);
    counter.current = 2;
    picked.current = { service: "", master: "", slot: "" };
    setName("");
    setTyping(false);
    setStep("service");
    setMessages([{ id: 0, from: "bot", text: t("greeting") }, { id: 1, from: "bot", text: t("askService") }]);
  };

  const choiceClass = "flex min-h-11 w-full items-center justify-between gap-3 border border-line bg-paper px-3 py-2 text-left text-sm transition-colors hover:border-red hover:text-red disabled:hover:border-line disabled:hover:text-ink";

  return (
    <div className="mx-auto w-full max-w-[440px] overflow-hidden border border-line bg-paper-2">
      <div className="flex min-h-14 items-center gap-3 border-b border-line bg-card px-4">
        <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center bg-red text-sm font-bold text-paper">M</span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{t("botName")}</p>
          <p className="font-mono text-[10px] text-muted">{typing ? t("typing") : t("botStatus")}</p>
        </div>
        <span className="border border-red px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wide text-red">{t("badge")}</span>
      </div>

      <div ref={log} role="log" aria-live="polite" aria-label={t("logLabel")} className="flex h-[22rem] flex-col gap-2 overflow-y-auto px-3 py-4 sm:h-[26rem]">
        {messages.map((message) => (
          <p
            key={message.id}
            className={`max-w-[84%] whitespace-pre-line px-3 py-2 text-sm leading-snug ${message.from === "user" ? "self-end bg-red text-paper" : "self-start border border-line bg-card"}`}
          >
            {message.text}
          </p>
        ))}
        {typing ? (
          <p aria-hidden="true" className="self-start border border-line bg-card px-3 py-2 font-mono text-sm tracking-widest text-muted">...</p>
        ) : null}
      </div>

      <div className="min-h-[11.5rem] border-t border-line bg-card/60 p-3">
        {step === "service" && (
          <div className="grid gap-2">
            {services.map((item) => (
              <button key={item.name} type="button" disabled={typing} onClick={() => chooseService(item)} className={choiceClass}>
                <span>{item.name}</span><span className="font-mono text-xs text-muted">{item.detail}</span>
              </button>
            ))}
          </div>
        )}
        {step === "master" && (
          <div className="grid gap-2">
            {masters.map((item) => (
              <button key={item.name} type="button" disabled={typing} onClick={() => chooseMaster(item)} className={choiceClass}>
                <span>{item.name}</span><span className="text-xs text-muted">{item.detail}</span>
              </button>
            ))}
          </div>
        )}
        {step === "slot" && (
          <div className="grid grid-cols-2 gap-2">
            {slots.map((slot) => (
              <button key={slot} type="button" disabled={typing} onClick={() => chooseSlot(slot)} className={choiceClass}>{slot}</button>
            ))}
          </div>
        )}
        {step === "name" && (
          <form onSubmit={submitName} className="flex gap-2">
            <label htmlFor="bot-demo-name" className="sr-only">{t("namePlaceholder")}</label>
            <input
              id="bot-demo-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={t("namePlaceholder")}
              maxLength={40}
              autoComplete="off"
              disabled={typing}
              className="min-h-11 min-w-0 flex-1 border border-line bg-paper px-3 text-sm outline-none placeholder:text-muted focus:border-red"
            />
            <button type="submit" disabled={typing} className="min-h-11 border border-red px-4 text-sm font-semibold transition-colors hover:bg-red hover:text-paper">{t("send")}</button>
          </form>
        )}
        {step === "done" && (
          <button type="button" onClick={restart} className={choiceClass}>
            <span>{t("restart")}</span><span aria-hidden="true">↺</span>
          </button>
        )}
      </div>
    </div>
  );
}
