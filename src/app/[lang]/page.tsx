import { notFound } from "next/navigation";
import { Hero } from "@/components/sections/Hero";
import { Help } from "@/components/sections/Help";
import { Work } from "@/components/sections/Work";
import { Services } from "@/components/sections/Services";
import { Contact } from "@/components/sections/Contact";
import { getDictionary, isLang } from "@/content/dictionaries";
import type { Lang } from "@/content/types";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { whatsappHref } from "@/lib/site";
import { StoneIntro } from "@/components/motion/StoneIntro";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const typedLang = lang as Lang;
  const dict = getDictionary(typedLang);

  return (
    <>
      <StoneIntro lang={typedLang} />
      <Hero lang={typedLang} dict={dict} />
      <Services lang={typedLang} dict={dict} />
      <Work lang={typedLang} dict={dict} />
      <Help lang={typedLang} dict={dict} />
      <Contact lang={typedLang} dict={dict} />
      <MobileCtaBar href={whatsappHref(typedLang)} label={dict.hero.cta} />
    </>
  );
}
