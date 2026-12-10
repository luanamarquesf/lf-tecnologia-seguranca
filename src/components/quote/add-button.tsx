"use client";
import { Check, ClipboardPlus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useQuote } from "@/features/quote/store";
import { Button } from "@/components/ui/button";

export function AddButton({ slug }: { slug: string }) {
  const { add, ready } = useQuote();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  return (
    <Button
      variant="outline"
      disabled={!ready}
      onClick={() => {
        add(slug);
        setAdded(true);
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setAdded(false), 1600);
      }}
    >
      <span aria-live="polite">
        {added ? <Check /> : <ClipboardPlus />}
        {added ? "Adicionado" : "Adicionar ao orçamento"}
      </span>
    </Button>
  );
}
