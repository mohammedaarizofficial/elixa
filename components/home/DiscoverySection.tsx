"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

const ACCORDS = [
  "AMBER",
  "ROSE",
  "OUD",
  "VETIVER",
  "VANILLA",
  "INCENSE",
  "MUSK",
] as const;

const SEASONS = ["SPRING", "SUMMER", "AUTUMN", "WINTER"] as const;
const WEATHERS = ["HOT", "WARM", "MILD", "COOL"] as const;
const TIMES = ["DAY", "EVENING", "NIGHT"] as const;

type Accord = (typeof ACCORDS)[number];
type Season = (typeof SEASONS)[number];
type Weather = (typeof WEATHERS)[number];
type MomentTime = (typeof TIMES)[number];
type PillAccent = "rose" | "blue" | "blueFill";

function titleCase(value: string) {
  return value.charAt(0) + value.slice(1).toLowerCase();
}

interface DiscoveryPillProps {
  label: string;
  selected: boolean;
  accent: PillAccent;
  onSelect: () => void;
}

function DiscoveryPill({
  label,
  selected,
  accent,
  onSelect,
}: DiscoveryPillProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        "rounded-full border px-4 py-2 text-[11px] font-medium tracking-widest uppercase transition-colors",
        "min-h-10 sm:min-h-0 sm:py-1.5",
        selected && accent === "rose" && "border-dusty-rose text-dusty-rose",
        selected && accent === "blue" && "border-french-blue text-foreground",
        selected &&
          accent === "blueFill" &&
          "border-french-blue bg-very-soft-french-blue text-foreground",
        !selected && "border-border bg-transparent text-muted",
      )}
    >
      {label}
    </button>
  );
}

export function DiscoverySection() {
  const headingId = useId();
  const [accord, setAccord] = useState<Accord>("ROSE");
  const [season, setSeason] = useState<Season>("AUTUMN");
  const [weather, setWeather] = useState<Weather>("COOL");
  const [time, setTime] = useState<MomentTime>("EVENING");

  return (
    <section
      aria-labelledby={headingId}
      className="mx-auto w-full max-w-6xl px-6 pb-20 pt-8 md:pb-28 md:pt-12"
    >
      <div className="grid items-start gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
        <div className="max-w-xl">
          <p className="text-xs font-medium tracking-widest text-pink-amber uppercase">
            Discover by accord
          </p>
          <h2
            id={headingId}
            className="mt-4 font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl"
          >
            Find the feeling first.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            Trace your way through texture, temperature and memory — then make
            the shortlist your own.
          </p>
          <div
            role="group"
            aria-label="Accord"
            className="mt-8 flex flex-wrap gap-2"
          >
            {ACCORDS.map((option) => (
              <DiscoveryPill
                key={option}
                label={option}
                selected={accord === option}
                accent="rose"
                onSelect={() => setAccord(option)}
              />
            ))}
          </div>
        </div>

        <div className="flex min-h-80 flex-col rounded-sm border border-border bg-surface px-8 py-10 sm:min-h-96 sm:px-10 sm:py-12 md:px-12 md:py-14">
          <p className="text-[10px] font-medium tracking-widest text-muted uppercase">
            For the moment
          </p>

          <div className="mt-8">
            <p className="text-[10px] font-medium tracking-widest text-dusty-rose uppercase">
              Season
            </p>
            <div
              role="group"
              aria-label="Season"
              className="mt-3 flex flex-wrap gap-2"
            >
              {SEASONS.map((option) => (
                <DiscoveryPill
                  key={option}
                  label={option}
                  selected={season === option}
                  accent="rose"
                  onSelect={() => setSeason(option)}
                />
              ))}
            </div>
          </div>

          <div className="mt-8">
            <p className="text-[10px] font-medium tracking-widest text-dusty-rose uppercase">
              Weather
            </p>
            <div
              role="group"
              aria-label="Weather"
              className="mt-3 flex flex-wrap gap-2"
            >
              {WEATHERS.map((option) => (
                <DiscoveryPill
                  key={option}
                  label={option}
                  selected={weather === option}
                  accent="blue"
                  onSelect={() => setWeather(option)}
                />
              ))}
            </div>
          </div>

          <div className="mt-8">
            <p className="text-[10px] font-medium tracking-widest text-french-blue uppercase">
              — Time
            </p>
            <div
              role="group"
              aria-label="Time"
              className="mt-3 flex flex-wrap gap-2"
            >
              {TIMES.map((option) => (
                <DiscoveryPill
                  key={option}
                  label={option}
                  selected={time === option}
                  accent="blueFill"
                  onSelect={() => setTime(option)}
                />
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-border pt-6">
            <p className="text-sm text-muted">
              Selected —{" "}
              <span className="text-foreground">
                {titleCase(accord)} · {titleCase(season)} · {titleCase(time)}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
