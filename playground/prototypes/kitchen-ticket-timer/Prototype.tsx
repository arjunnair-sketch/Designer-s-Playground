"use client";

import { useEffect, useRef, useState } from "react";
import { ControlPanel, type Control } from "@/components/ControlPanel";
import { Icon } from "@/components/Icon";

// Kitchen Display System: open tickets age on a kitchen clock and change
// colour as they wait. Demo brand: Delhi Darbar. No real merchant data.

type Station = "Tandoor" | "Curry" | "Grill" | "Bar";
type Channel = "Dine In" | "Takeaway" | "Delivery";
type Item = { qty: number; name: string; station: Station; note?: string };
type Ticket = { id: number; channel: Channel; table?: string; items: Item[]; placedAt: number; done: Station[] };
type Level = "ok" | "warn" | "late";

const STATIONS: Station[] = ["Tandoor", "Curry", "Grill", "Bar"];
const MENU: { name: string; station: Station; notes?: string[] }[] = [
  { name: "Paneer Tikka", station: "Tandoor", notes: ["Well done"] },
  { name: "Butter Naan", station: "Tandoor", notes: ["Extra butter"] },
  { name: "Tandoori Roti", station: "Tandoor" },
  { name: "Dal Makhani", station: "Curry" },
  { name: "Paneer Butter Masala", station: "Curry", notes: ["Less spicy"] },
  { name: "Veg Biryani", station: "Curry", notes: ["No onion"] },
  { name: "Chicken Seekh Kebab", station: "Grill" },
  { name: "Malai Chicken Tikka", station: "Grill", notes: ["Mild"] },
  { name: "Masala Chaas", station: "Bar" },
  { name: "Sweet Lassi", station: "Bar", notes: ["Less sugar"] },
  { name: "Fresh Lime Soda", station: "Bar" },
];

const OPEN_AT = 12 * 3600 + 30 * 60; // the kitchen clock starts at 12:30 pm
const MIN = 60;

// The first tickets are fixed, so the page looks the same every time it opens.
const FIRST: Ticket[] = [
  { id: 101, channel: "Dine In", table: "T4", placedAt: OPEN_AT - 17 * MIN, done: [], items: [{ qty: 2, name: "Paneer Tikka", station: "Tandoor" }, { qty: 1, name: "Dal Makhani", station: "Curry" }, { qty: 4, name: "Butter Naan", station: "Tandoor", note: "Extra butter" }] },
  { id: 102, channel: "Delivery", placedAt: OPEN_AT - 12 * MIN, done: [], items: [{ qty: 1, name: "Veg Biryani", station: "Curry", note: "No onion" }, { qty: 2, name: "Sweet Lassi", station: "Bar" }] },
  { id: 103, channel: "Dine In", table: "T9", placedAt: OPEN_AT - 9 * MIN, done: [], items: [{ qty: 1, name: "Chicken Seekh Kebab", station: "Grill" }, { qty: 1, name: "Malai Chicken Tikka", station: "Grill", note: "Mild" }, { qty: 3, name: "Tandoori Roti", station: "Tandoor" }] },
  { id: 104, channel: "Takeaway", placedAt: OPEN_AT - 6 * MIN, done: [], items: [{ qty: 1, name: "Paneer Butter Masala", station: "Curry", note: "Less spicy" }, { qty: 2, name: "Butter Naan", station: "Tandoor" }] },
  { id: 105, channel: "Dine In", table: "T2", placedAt: OPEN_AT - 3 * MIN, done: [], items: [{ qty: 2, name: "Masala Chaas", station: "Bar" }, { qty: 1, name: "Dal Makhani", station: "Curry" }] },
  { id: 106, channel: "Delivery", placedAt: OPEN_AT - 1 * MIN, done: [], items: [{ qty: 1, name: "Malai Chicken Tikka", station: "Grill" }, { qty: 1, name: "Fresh Lime Soda", station: "Bar" }] },
];

const DEFAULTS = { speed: 10, warnAfter: 8, lateAfter: 15, newOrders: true };
const CONTROLS: Control[] = [
  { type: "choice", key: "speed", label: "Kitchen clock", options: [{ value: 1, label: "Real time" }, { value: 10, label: "10×" }, { value: 30, label: "30×" }, { value: 60, label: "60×" }] },
  { type: "choice", key: "warnAfter", label: "Amber after", options: [5, 8, 10].map((m) => ({ value: m, label: `${m} min` })) },
  { type: "choice", key: "lateAfter", label: "Red after", options: [10, 15, 20].map((m) => ({ value: m, label: `${m} min` })) },
  { type: "toggle", key: "newOrders", label: "New orders keep coming" },
];

const LEVEL_LABEL: Record<Level, string> = { ok: "On time", warn: "Waiting", late: "Late" };
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const clock = (s: number) => {
  const h = Math.floor(s / 3600) % 24;
  const m = Math.floor((s % 3600) / 60);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
};

function randomTicket(id: number, now: number): Ticket {
  const channel = pick<Channel>(["Dine In", "Dine In", "Takeaway", "Delivery"]);
  const count = 1 + Math.floor(Math.random() * 3);
  const items: Item[] = [];
  while (items.length < count) {
    const dish = pick(MENU);
    if (items.some((i) => i.name === dish.name)) continue;
    items.push({ qty: 1 + Math.floor(Math.random() * 3), name: dish.name, station: dish.station, note: dish.notes && Math.random() < 0.4 ? pick(dish.notes) : undefined });
  }
  return { id, channel, table: channel === "Dine In" ? `T${1 + Math.floor(Math.random() * 12)}` : undefined, placedAt: now, items, done: [] };
}

export function KitchenTickets({ groupBy = "time" }: { groupBy?: "time" | "station" }) {
  const [values, setValues] = useState(DEFAULTS);
  const [now, setNow] = useState(OPEN_AT);
  const [tickets, setTickets] = useState<Ticket[]>(FIRST);
  const nextId = useRef(107);
  const lastArrival = useRef(OPEN_AT);

  useEffect(() => {
    const timer = setInterval(() => setNow((n) => n + values.speed), 1000);
    return () => clearInterval(timer);
  }, [values.speed]);

  // About one new order every three kitchen minutes, up to twelve open tickets.
  useEffect(() => {
    if (!values.newOrders) {
      lastArrival.current = now;
      return;
    }
    if (now - lastArrival.current >= 3 * MIN) {
      lastArrival.current = now;
      setTickets((ts) => (ts.length >= 12 ? ts : [...ts, randomTicket(nextId.current++, now)]));
    }
  }, [now, values.newOrders]);

  const level = (t: Ticket): Level => {
    const age = now - t.placedAt;
    if (age >= values.lateAfter * MIN) return "late";
    if (age >= values.warnAfter * MIN) return "warn";
    return "ok";
  };
  const bump = (id: number, station?: Station) =>
    setTickets((ts) =>
      ts.flatMap((t) => {
        if (t.id !== id) return [t];
        if (!station) return [];
        const done = [...t.done, station];
        const left = t.items.filter((i) => !done.includes(i.station));
        return left.length ? [{ ...t, done }] : [];
      }),
    );

  const open = [...tickets].sort((a, b) => a.placedAt - b.placedAt);
  const counts = { warn: open.filter((t) => level(t) === "warn").length, late: open.filter((t) => level(t) === "late").length };

  return (
    <div className="min-h-dvh bg-surface-secondary">
      <header className="sticky top-0 z-10 flex flex-wrap items-center gap-x-8 gap-y-2 border-b border-border-primary bg-surface-primary px-4 py-3">
        <div className="flex items-center gap-2">
          <Icon name="soup_kitchen" size={24} className="text-icon-brand" />
          <div>
            <p className="text-title-l">Delhi Darbar · Kitchen</p>
            <p className="text-body-s text-text-secondary">{groupBy === "station" ? "Tickets by station" : "Tickets, oldest first"}</p>
          </div>
        </div>
        <dl className="flex gap-6">
          <Stat label="Open" value={open.length} />
          <Stat label="Waiting" value={counts.warn} />
          <Stat label="Late" value={counts.late} error={counts.late > 0} />
        </dl>
        <div className="ml-auto text-right">
          <p className="text-title-l tabular-nums">{clock(now)}</p>
          <p className="text-body-s text-text-secondary">Kitchen time</p>
        </div>
      </header>

      <main className="p-4 pb-24">
        {open.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-24 text-center">
            <Icon name="check_circle" size={24} className="text-icon-brand" />
            <p className="text-title-m">All caught up</p>
            <p className="text-body-m text-text-secondary">New tickets appear here as orders come in.</p>
          </div>
        ) : groupBy === "station" ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {STATIONS.map((station) => {
              const mine = open.filter((t) => !t.done.includes(station) && t.items.some((i) => i.station === station));
              return (
                <section key={station} className="flex flex-col gap-4">
                  <h2 className="flex items-baseline justify-between text-title-m">
                    {station}
                    <span className="text-label-m text-text-secondary">{mine.length} open</span>
                  </h2>
                  {mine.length ? (
                    mine.map((t) => (
                      <TicketCard key={t.id} ticket={t} age={now - t.placedAt} level={level(t)} items={t.items.filter((i) => i.station === station)} bumpLabel={`Done at ${station}`} onBump={() => bump(t.id, station)} />
                    ))
                  ) : (
                    <p className="rounded-medium border border-border-primary bg-surface-primary p-4 text-body-s text-text-secondary">Nothing for {station}.</p>
                  )}
                </section>
              );
            })}
          </div>
        ) : (
          <div className="grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(240px,1fr))]">
            {open.map((t) => (
              <TicketCard key={t.id} ticket={t} age={now - t.placedAt} level={level(t)} items={t.items} showStation bumpLabel="Bump" onBump={() => bump(t.id)} />
            ))}
          </div>
        )}
      </main>

      <ControlPanel controls={CONTROLS} values={values} defaults={DEFAULTS} onChange={setValues} />
    </div>
  );
}

function Stat({ label, value, error = false }: { label: string; value: number; error?: boolean }) {
  return (
    <div>
      <dt className="text-label-s text-text-secondary">{label}</dt>
      <dd className={`text-display-s tabular-nums ${error ? "text-text-error" : ""}`}>{value}</dd>
    </div>
  );
}

function TicketCard({
  ticket,
  age,
  level,
  items,
  showStation = false,
  bumpLabel,
  onBump,
}: {
  ticket: Ticket;
  age: number;
  level: Level;
  items: Item[];
  showStation?: boolean;
  bumpLabel: string;
  onBump: () => void;
}) {
  const surface = level === "late" ? "bg-surface-error border-border-error" : level === "warn" ? "bg-surface-warning border-border-primary" : "bg-surface-primary border-border-primary";
  return (
    <article className={`flex flex-col rounded-medium border ${surface}`} aria-label={`Ticket ${ticket.id}, ${LEVEL_LABEL[level]}`}>
      <header className="flex items-start justify-between gap-2 p-4 pb-2">
        <div>
          <p className="text-title-l">#{ticket.id}</p>
          <p className="text-label-m text-text-secondary">
            {ticket.channel}
            {ticket.table ? ` · ${ticket.table}` : ""}
          </p>
        </div>
        <div className="text-right">
          <p className={`text-display-s tabular-nums ${level === "late" ? "text-text-error" : ""}`}>{mmss(age)}</p>
          <p className={`text-label-s ${level === "late" ? "text-text-error" : "text-text-secondary"}`}>{LEVEL_LABEL[level]}</p>
        </div>
      </header>
      <ul className="flex flex-1 flex-col gap-2 px-4 py-2">
        {items.map((i) => (
          <li key={i.name} className="flex items-start gap-2">
            <span className="w-8 shrink-0 text-title-m tabular-nums">{i.qty}×</span>
            <div className="min-w-0 flex-1">
              <p className="text-body-m">{i.name}</p>
              {i.note && <p className="text-body-s text-text-secondary">{i.note}</p>}
            </div>
            {showStation && <span className="pt-badge mt-0.5">{i.station}</span>}
          </li>
        ))}
      </ul>
      <div className="p-4 pt-2">
        <button type="button" className="pt-btn pt-btn-primary w-full" onClick={onBump}>
          <Icon name="check" size={20} />
          {bumpLabel}
        </button>
      </div>
    </article>
  );
}

export default function Prototype() {
  return <KitchenTickets groupBy="time" />;
}
