import { CalendarCheck, Package, Zap, TrendingUp } from "lucide-react";

type Props = { lang: "es" | "en"; label: string };

const copy = {
  es: {
    app: "Panel de gestión",
    today: "Hoy",
    bookings: "Turnos",
    orders: "Pedidos",
    auto: "Automatizado",
    week: "Esta semana",
    rows: [
      ["10:00", "Turno confirmado por WhatsApp"],
      ["11:30", "Pedido #284 listo para enviar"],
      ["13:15", "Factura enviada automáticamente"],
      ["16:00", "Recordatorio enviado al cliente"],
      ["18:00", "Stock actualizado en la tienda"],
    ],
    saved: "horas ahorradas",
  },
  en: {
    app: "Business dashboard",
    today: "Today",
    bookings: "Bookings",
    orders: "Orders",
    auto: "Automated",
    week: "This week",
    rows: [
      ["10:00", "Booking confirmed via WhatsApp"],
      ["11:30", "Order #284 ready to ship"],
      ["13:15", "Invoice sent automatically"],
      ["16:00", "Reminder sent to customer"],
      ["18:00", "Store stock updated"],
    ],
    saved: "hours saved",
  },
};

/**
 * Self-hosted hero illustration: a mock dashboard of the kind of custom system
 * Blue Solutions builds. Pure HTML/CSS, so it loads instantly and is ours.
 */
export function HeroMockup({ lang, label }: Props) {
  const t = copy[lang];
  const bars = [38, 55, 47, 70, 62, 84, 76];

  return (
    <div
      role="img"
      aria-label={label}
      className="flex aspect-[4/5] w-full flex-col gap-4 bg-gradient-to-br from-[hsl(222_47%_9%)] via-[hsl(222_47%_7%)] to-[hsl(222_60%_14%)] p-5 text-left sm:p-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
        </div>
        <span className="text-xs font-medium text-muted-foreground">{t.app}</span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: CalendarCheck, label: t.bookings, value: "18" },
          { icon: Package, label: t.orders, value: "42" },
          { icon: Zap, label: t.auto, value: "96%" },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="rounded-md border border-border/50 bg-card/60 p-3">
            <Icon className="h-4 w-4 text-primary" aria-hidden />
            <p className="mt-2 font-display text-xl font-semibold text-foreground">{value}</p>
            <p className="text-[0.7rem] text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-md border border-border/50 bg-card/60 p-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-muted-foreground">{t.week}</p>
          <p className="flex items-center gap-1 text-xs font-semibold text-primary">
            <TrendingUp className="h-3.5 w-3.5" aria-hidden />
            12 {t.saved}
          </p>
        </div>
        <div className="mt-3 flex h-20 items-end gap-2">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm bg-primary/70"
              style={{ height: `${h}%`, opacity: 0.45 + i * 0.08 }}
            />
          ))}
        </div>
      </div>

      <div className="flex-1 rounded-md border border-border/50 bg-card/60 p-4">
        <p className="text-xs font-medium text-muted-foreground">{t.today}</p>
        <ul className="mt-3 space-y-3">
          {t.rows.map(([time, text]) => (
            <li key={time} className="flex items-start gap-3 text-sm">
              <span className="mt-0.5 font-mono text-xs text-primary">{time}</span>
              <span className="text-foreground/90">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
