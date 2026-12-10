import type { Lang } from "@/content/types";

/**
 * Upright phone that holds a real project screenshot. Until Gabriel's finance
 * app screenshots (with fictional data) exist, it shows a neutral skeleton of
 * the app instead of invented numbers. To swap: pass `src` with the image.
 */
export function PhonePreview({
  label,
  lang,
  src,
  size = "md",
}: {
  label: string;
  lang: Lang;
  src?: string;
  /** md: the hero phone. sm: fills its container (project stories). */
  size?: "md" | "sm";
}) {
  const sm = size === "sm";
  return (
    <figure className={sm ? "relative w-full" : "relative mx-auto w-[min(17rem,72vw)]"}>
      <div
        className={
          sm
            ? "rounded-[1.6rem] bg-navy p-1.5 shadow-[0_24px_48px_-24px_rgb(24_37_68/0.55)] ring-1 ring-cream/10 sm:rounded-[2rem] sm:p-2"
            : "rounded-[2.6rem] bg-navy p-2.5 shadow-[0_30px_60px_-30px_rgb(24_37_68/0.55)] ring-1 ring-cream/10"
        }
      >
        <div
          className={
            sm
              ? "relative aspect-[9/19.5] overflow-hidden rounded-[1.25rem] bg-bg sm:rounded-[1.6rem]"
              : "relative aspect-[9/19.5] overflow-hidden rounded-[2.1rem] bg-bg"
          }
        >
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt={label} loading={sm ? "lazy" : undefined} className="size-full object-cover object-top" />
          ) : (
            <Skeleton lang={lang} />
          )}
        </div>
      </div>
    </figure>
  );
}

function Skeleton({ lang }: { lang: Lang }) {
  const bar = "rounded-full bg-surface-2";
  return (
    <div
      className="flex h-full flex-col gap-4 px-4 pt-10 pb-5"
      role="img"
      aria-label={
        lang === "es"
          ? "Vista previa de la app; la captura real se agrega pronto"
          : "App preview; the real screenshot is coming soon"
      }
    >
      <div className="mx-auto h-1.5 w-16 rounded-full bg-border" />
      <div className="flex items-center justify-between">
        <div className={`${bar} h-3 w-20`} />
        <div className="size-7 rounded-full bg-surface-2" />
      </div>
      <div className="rounded-2xl bg-navy p-4">
        <div className="h-2.5 w-16 rounded-full bg-cream/30" />
        <div className="mt-3 h-6 w-32 rounded-full bg-cream/80" />
        <div className="mt-4 flex gap-2">
          <div className="h-2 w-12 rounded-full bg-grana-light" />
          <div className="h-2 w-10 rounded-full bg-cream/30" />
        </div>
      </div>
      <div className="flex h-20 items-end gap-1.5 px-1">
        {[40, 65, 35, 80, 55, 90, 60].map((h, i) => (
          <div
            key={i}
            className={i === 5 ? "flex-1 rounded-sm bg-accent" : "flex-1 rounded-sm bg-surface-2"}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      {[0, 1, 2].map((row) => (
        <div key={row} className="flex items-center gap-3">
          <div className="size-8 flex-none rotate-45 scale-75 rounded-[4px] bg-surface-2" />
          <div className="flex-1 space-y-1.5">
            <div className={`${bar} h-2.5 w-3/4`} />
            <div className={`${bar} h-2 w-1/2 opacity-70`} />
          </div>
          <div className={`${bar} h-2.5 w-10`} />
        </div>
      ))}
    </div>
  );
}
