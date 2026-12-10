"use client";
import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/config/site";

export function WhatsAppStatus() {
  if (whatsappLink("")) return null;
  return (
    <p className="notice" id="whatsapp">
      O WhatsApp de atendimento ainda não foi configurado. Você pode preparar e
      copiar a mensagem.
    </p>
  );
}
export function WhatsAppAction({ message }: { message: string }) {
  const [status, setStatus] = useState("");
  const href = whatsappLink(message);
  return (
    <div className="message-action">
      {href ? (
        <Button variant="contact" asChild>
          <a href={href} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={19} /> Abrir no WhatsApp
          </a>
        </Button>
      ) : (
        <>
          <label>
            Mensagem de orçamento
            <textarea readOnly value={message} rows={7} />
          </label>
          <Button
            variant="outline"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(message);
                setStatus("Mensagem copiada.");
              } catch {
                setStatus("Selecione e copie o texto da mensagem.");
              }
            }}
          >
            Copiar mensagem
          </Button>
          <p role="status">{status}</p>
        </>
      )}
    </div>
  );
}
