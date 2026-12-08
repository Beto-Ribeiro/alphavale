import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import { MotionSection } from '../components/motion/MotionSection';

interface ContactCTAProps {
  selectedSubject?: string;
}

export function ContactCTA({ selectedSubject }: ContactCTAProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Comprar imóvel');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedSubject) {
      setMessage(`Tenho interesse em saber mais sobre: ${selectedSubject}.`);
      setSubmitted(false);
    }
  }, [selectedSubject]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Informe seu nome e um telefone para simular o envio.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <MotionSection
      id="contato"
      ariaLabelledBy="contact-heading"
      className="py-10 min-[840px]:py-16"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-6 rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-sm)] sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          {/* Canais com marcação transparente de pendência */}
          <div>
            <p className="text-xs font-semibold tracking-[0.06em] text-[var(--text-muted)] uppercase">
              Atendimento · Taubaté, SP
            </p>
            <h2
              id="contact-heading"
              className="mt-1.5 font-display text-[clamp(1.65rem,4vw,2.35rem)] font-medium leading-tight text-[var(--text-primary)]"
            >
              Converse com a equipe
            </h2>
            <p className="mt-2.5 max-w-[44ch] text-sm leading-relaxed text-[var(--text-secondary)]">
              Os canais diretos serão conectados aos números oficiais da Alpha Vale Imobiliária na etapa de publicação.
            </p>

            <div className="mt-5 space-y-2.5">
              <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3">
                <MessageCircle className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[var(--text-primary)]">WhatsApp</p>
                  <p className="truncate text-xs text-[var(--text-muted)]">
                    {BRAND_INFO.channels.whatsappLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3">
                <Phone className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[var(--text-primary)]">Telefone</p>
                  <p className="truncate text-xs text-[var(--text-muted)]">
                    {BRAND_INFO.channels.phoneLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3">
                <Mail className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[var(--text-primary)]">E-mail</p>
                  <p className="truncate text-xs text-[var(--text-muted)]">
                    {BRAND_INFO.channels.emailLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3">
                <Instagram className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[var(--text-primary)]">Instagram</p>
                  <p className="truncate text-xs text-[var(--text-muted)]">
                    {BRAND_INFO.channels.instagramLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[var(--text-primary)]">Atuação</p>
                  <p className="truncate text-xs text-[var(--text-muted)]">
                    {BRAND_INFO.channels.officeLabel}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulário demonstrativo local */}
          <div className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="font-display text-lg font-medium text-[var(--text-primary)]">
                Solicitar visita ou contato
              </h3>
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[10.5px] font-semibold text-[var(--text-muted)]">
                Simulação local
              </span>
            </div>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
              >
                <div className="flex items-center gap-2 text-[var(--accent-primary)]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <span className="text-sm font-semibold">
                    Simulação concluída nesta tela
                  </span>
                </div>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  Obrigado, {name}. Nenhum dado foi enviado para servidor porque este projeto é uma demonstração frontend. Na versão final, esta solicitação seguirá para o atendimento oficial da Alpha Vale.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="mt-4 inline-flex min-h-[44px] items-center rounded-full border border-[var(--border-strong)] px-4 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)]"
                >
                  Testar novamente
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]"
                  >
                    Seu nome
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Como prefere ser chamado"
                    className="h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]"
                    >
                      WhatsApp ou telefone
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(12) 99999-0000"
                      className="h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-interest"
                      className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]"
                    >
                      Assunto
                    </label>
                    <select
                      id="contact-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                    >
                      <option value="Comprar imóvel">Comprar imóvel</option>
                      <option value="Alugar imóvel">Alugar imóvel</option>
                      <option value="Avaliar ou anunciar">Avaliar ou anunciar</option>
                      <option value="Agendar visita">Agendar visita</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]"
                  >
                    O que você procura em Taubaté
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Bairro desejado, quantidade de quartos ou melhor horário..."
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-semibold text-[var(--accent-warm)]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[var(--accent-primary)] px-6 text-sm font-semibold text-[var(--accent-on-primary)] transition-colors hover:bg-[var(--accent-primary-hover)]"
                >
                  Simular solicitação de atendimento
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
