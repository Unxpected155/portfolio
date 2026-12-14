import { NotFoundView } from "@/components/sections/NotFoundView";
import { defaultLocale } from "@/content/dictionaries";

// not-found cannot read route params, so it uses the default locale for copy.
export default function NotFound() {
  return <NotFoundView lang={defaultLocale} />;
}
