"use client";

import Link from "next/link";
import { platformProduct } from "@/lib/site-config";
import { useI18n } from "@/lib/i18n";

export function PlatformProduct() {
  const { t } = useI18n();
  const p = t.platformProduct;
  return (
    <div className="accent-cyan mb-16">
      <h3 className="text-xl font-medium text-[var(--color-fg)] [text-wrap:balance]">{p.title}</h3>
      <dl className="mt-6 border-t border-[var(--color-hairline-strong)]">
        {platformProduct.map((item, i) => (
          <div
            key={item.id}
            className="grid gap-2 border-b border-[var(--color-hairline)] py-6 sm:grid-cols-[200px_1fr] sm:gap-8"
          >
            <dt className="font-display text-xl text-accent">{p.items[i].name}</dt>
            <dd>
              <p className="max-w-2xl text-base leading-relaxed text-[var(--color-fg)]">{p.items[i].proof}</p>
              <Link href={item.href} className="mt-2 inline-block py-1 text-sm font-medium text-accent hover:underline">
                {p.items[i].link} →
              </Link>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
