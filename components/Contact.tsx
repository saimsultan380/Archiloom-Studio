"use client";

import { ContactHub } from "@/components/ContactHub";

export function Contact({ formOnly = false }: { formOnly?: boolean }) {
  return <ContactHub embedded={!formOnly} />;
}
