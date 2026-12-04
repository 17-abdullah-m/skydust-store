"use client";

import Link from "next/link";
import { useLang } from "./LanguageProvider";

export function HeaderAccount({ layout = "bar" }: { layout?: "bar" | "menu" }) {
  const { t } = useLang();
  const itemClass = layout === "menu" ? "block py-1 hover:opacity-60" : "hidden hover:opacity-60 sm:inline";

  return (
    <>
      <Link href="/login" className={itemClass}>{t.login}</Link>
      <Link href="/signup" className={itemClass}>{t.signup}</Link>
    </>
  );
}
