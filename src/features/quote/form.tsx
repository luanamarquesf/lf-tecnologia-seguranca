"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { WhatsAppAction } from "@/components/quote/whatsapp-action";

const text = (min: number, max: number, message: string) =>
  z.string().trim().min(min, message).max(max, "Texto acima do limite.");
const schema = z.object({
  name: text(2, 100, "Informe seu nome."),
  phone: z
    .string()
    .trim()
    .min(10, "Informe o telefone com DDD.")
    .max(24, "Telefone inválido.")
    .regex(
      /^(?:\+?55[\s.-]?)?\(?[1-9]\d\)?[\s.-]?\d{4,5}[\s.-]?\d{4}$/,
      "Informe um telefone brasileiro com DDD.",
    ),
  city: text(2, 100, "Informe sua cidade."),
  property: z.enum(["Residencial", "Comercial", "Rural", "Outro"], {
    error: "Selecione o tipo de imóvel.",
  }),
  service: text(1, 100, "Selecione um serviço."),
  cameras: z
    .string()
    .regex(/^$|^(?:0|[1-9]\d{0,2})$/, "Informe uma quantidade entre 0 e 999."),
  internet: z.enum(["Sim", "Não", "Não sei"], {
    error: "Informe se o imóvel tem internet.",
  }),
  details: text(
    10,
    1200,
    "Descreva sua necessidade em pelo menos 10 caracteres.",
  ),
  consent: z
    .boolean()
    .refine((value) => value, "Marque o consentimento para continuar."),
});

type Fields = z.infer<typeof schema>;
type Props = {
  services: { slug: string; name: string }[];
  products: { slug: string; name: string }[];
};

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <p className="field-error" id={id + "-error"}>
          {error}
        </p>
      )}
    </div>
  );
}
export function QuoteForm(props: Props) {
  const query = useSearchParams();
  return (
    <Form
      key={query.toString()}
      initialService={query.get("servico")}
      productSlug={query.get("produto")}
      {...props}
    />
  );
}
function Form({
  services,
  products,
  initialService,
  productSlug,
}: Props & { initialService: string | null; productSlug: string | null }) {
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Fields>({
    resolver: zodResolver(schema),
    defaultValues: {
      service: services.some((service) => service.slug === initialService)
        ? (initialService ?? "")
        : "",
      cameras: "",
      consent: false,
    },
  });
  const product = products.find((item) => item.slug === productSlug);
  function submit(data: Fields) {
    const service =
      services.find((item) => item.slug === data.service)?.name ??
      "Orientação para escolher";
    setMessage(
      [
        "Olá! Gostaria de solicitar um orçamento à LF Tecnologia & Segurança.",
        "",
        `Nome: ${data.name}`,
        `Telefone: ${data.phone}`,
        `Cidade: ${data.city}`,
        `Tipo de imóvel: ${data.property}`,
        `Serviço: ${service}`,
        product ? `Equipamento de referência: ${product.name}` : null,
        `Quantidade estimada de câmeras: ${data.cameras || "A definir"}`,
        `Internet no imóvel: ${data.internet}`,
        "",
        `Necessidade: ${data.details}`,
      ]
        .filter((line) => line !== null)
        .join("\n"),
    );
  }
  const attrs = (name: keyof Fields) => ({
    id: name,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? name + "-error" : undefined,
    ...register(name),
  });
  return (
    <div className="form-panel quote-form">
      {product && (
        <p className="notice">Equipamento de referência: {product.name}</p>
      )}
      <form
        onSubmit={handleSubmit(submit)}
        onChange={() => {
          if (message) setMessage("");
        }}
        noValidate
      >
        <div className="form-grid">
          <Field id="name" label="Nome" error={errors.name?.message}>
            <input
              {...attrs("name")}
              autoComplete="name"
              maxLength={100}
              required
            />
          </Field>
          <Field
            id="phone"
            label="Telefone com DDD"
            error={errors.phone?.message}
          >
            <input
              {...attrs("phone")}
              type="tel"
              autoComplete="tel"
              maxLength={24}
              required
            />
          </Field>
          <Field id="city" label="Cidade" error={errors.city?.message}>
            <input
              {...attrs("city")}
              autoComplete="address-level2"
              maxLength={100}
              required
            />
          </Field>
          <Field
            id="property"
            label="Tipo de imóvel"
            error={errors.property?.message}
          >
            <select {...attrs("property")} defaultValue="" required>
              <option value="" disabled>
                Selecione
              </option>
              {["Residencial", "Comercial", "Rural", "Outro"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </Field>
          <Field
            id="service"
            label="Serviço desejado"
            error={errors.service?.message}
          >
            <select {...attrs("service")} required>
              <option value="" disabled>
                Selecione
              </option>
              {services.map((service) => (
                <option key={service.slug} value={service.slug}>
                  {service.name}
                </option>
              ))}
              <option value="orientacao">Preciso de orientação</option>
            </select>
          </Field>
          <Field
            id="cameras"
            label="Quantidade estimada de câmeras (opcional)"
            error={errors.cameras?.message}
          >
            <input {...attrs("cameras")} inputMode="numeric" maxLength={3} />
          </Field>
          <Field
            id="internet"
            label="O imóvel tem internet?"
            error={errors.internet?.message}
          >
            <select {...attrs("internet")} defaultValue="" required>
              <option value="" disabled>
                Selecione
              </option>
              {["Sim", "Não", "Não sei"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </Field>
        </div>
        <Field
          id="details"
          label="Descreva sua necessidade"
          error={errors.details?.message}
        >
          <textarea {...attrs("details")} rows={5} maxLength={1200} required />
        </Field>
        <label className="check-field">
          <input {...attrs("consent")} type="checkbox" required />
          <span>
            Autorizo o uso dos dados informados para responder à solicitação,
            conforme a{" "}
            <Link className="text-link" href="/privacidade/">
              política de privacidade
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p className="field-error" id="consent-error">
            {errors.consent.message}
          </p>
        )}
        <Button type="submit">Preparar mensagem de orçamento</Button>
      </form>
      {message && (
        <section className="message-result">
          <h2 role="status">Mensagem pronta para envio</h2>
          <WhatsAppAction message={message} />
        </section>
      )}
    </div>
  );
}
