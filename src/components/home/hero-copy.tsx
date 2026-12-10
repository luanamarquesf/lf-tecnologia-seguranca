"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ClipboardList, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
export function HeroCopy() {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      className="hero-copy"
      initial={false}
      animate={reducedMotion ? undefined : { y: [6, 0] }}
      transition={{ duration: 0.35 }}
    >
      <p className="eyebrow">
        <MapPin size={15} /> Camanducaia, MG e região
      </p>
      <h1>
        Tecnologia que protege.
        <br /> <span>Segurança que conecta.</span>
      </h1>
      <p className="hero-description">
        Soluções completas em segurança eletrônica, videomonitoramento e
        conectividade para sua residência, empresa ou propriedade rural.
      </p>
      <div className="button-row">
        <Button asChild>
          <Link href="/orcamento/">
            <ClipboardList size={19} /> Solicitar orçamento
          </Link>
        </Button>
        <Button variant="light" asChild>
          <Link href="/produtos/">Conhecer produtos</Link>
        </Button>
      </div>
    </motion.div>
  );
}
