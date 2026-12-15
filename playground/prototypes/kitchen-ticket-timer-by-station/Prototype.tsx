"use client";

// A variant: the original's screen with one column per station.
// The original (../kitchen-ticket-timer) stays exactly as it was.
import { KitchenTickets } from "../kitchen-ticket-timer/Prototype";

export default function Prototype() {
  return <KitchenTickets groupBy="station" />;
}
