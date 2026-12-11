import Link from "next/link";
import { Mail } from "lucide-react";
import type { Dictionary, Lang } from "@/content/types";
import { site } from "@/lib/site";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";

const icon =
  "grid size-11 place-items-center rounded-lg text-muted transition-colors duration-[120ms] hover:bg-surface hover:text-text";

/**
 * Footer (final pass): on the page's 1200 px wrap like every section, the
 * logo, the three contact icons (44 px targets), the link for technical
 * teams, and a quiet last line with the year and S.D.G. No monospace.
 */
export function Footer({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[1200px] px-6 pt-12 pb-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <Link href={`/${lang}`} aria-label={dict.name} className="inline-flex min-h-11 w-fit items-center rounded-lg">
            <Logo className="h-8" />
          </Link>

          <p className="text-base text-muted">
            {dict.footer.techPrompt}{" "}
            <Link
              href={`/${lang}/ingenieria`}
              className="inline-flex min-h-11 items-center font-semibold text-text underline decoration-accent decoration-2 underline-offset-[5px] transition-colors duration-[120ms] hover:text-accent"
            >
              {dict.footer.techLink}
            </Link>
          </p>

          <div className="-ml-3 flex items-center gap-1 lg:ml-0">
            <a href={`mailto:${site.email}`} aria-label={`Email: ${site.email}`} className={icon}>
              <Mail className="size-5" aria-hidden="true" />
            </a>
            {site.githubEnabled ? (
              <a href={site.social.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub" className={icon}>
                <GithubIcon className="size-5" />
              </a>
            ) : null}
            <a href={site.social.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn" className={icon}>
              <LinkedinIcon className="size-5" />
            </a>
          </div>
        </div>

        <p className="mt-10 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-border pt-6 text-sm text-muted">
          <span>
            © {year} {dict.name} · {dict.footer.rights}
          </span>
          <span>S.D.G.</span>
        </p>
      </div>
    </footer>
  );
}
