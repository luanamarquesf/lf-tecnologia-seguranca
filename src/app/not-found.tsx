import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function NotFound() {
  return (
    <section className="wrap section">
      <div className="empty">
        <h1>Página não encontrada</h1>
        <p>Confira o endereço ou volte para o início.</p>
        <Button asChild>
          <Link href="/">Voltar ao início</Link>
        </Button>
      </div>
    </section>
  );
}
