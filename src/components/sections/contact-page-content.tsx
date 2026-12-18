"use client";

import { Suspense, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  User,
} from "lucide-react";
import { Container } from "@/components/layout";
import { ScrollReveal } from "@/components/motion";
import { Button } from "@/components/ui";
import { FLEET_VEHICLES, formatInr } from "@/data/fleet";
import { buildWhatsAppUrl, PICKUP_LOCATIONS, siteConfig } from "@/lib/site";

interface ContactFormState {
  fullName: string;
  phone: string;
  vehicleId: string;
  pickupLocation: string;
  pickupDate: string;
  returnDate: string;
  notes: string;
}

const INITIAL_FORM: ContactFormState = {
  fullName: "",
  phone: "",
  vehicleId: FLEET_VEHICLES[0].id,
  pickupLocation: PICKUP_LOCATIONS[0],
  pickupDate: "",
  returnDate: "",
  notes: "",
};

/**
 * Dedicated Contact & WhatsApp Booking screen featuring direct phone access
 * (+91 93419 09911), Pandeypur 24x7 hub info, and a structured WhatsApp submission form.
 */
function ContactFormCard() {
  const searchParams = useSearchParams();
  const initialCarParam = searchParams.get("car");
  const initialVehicleId =
    initialCarParam && FLEET_VEHICLES.some((v) => v.id === initialCarParam)
      ? initialCarParam
      : FLEET_VEHICLES[0].id;

  const [form, setForm] = useState<ContactFormState>({
    ...INITIAL_FORM,
    vehicleId: initialVehicleId,
  });
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  const selectedVehicle = FLEET_VEHICLES.find((v) => v.id === form.vehicleId);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const cleanName = form.fullName.trim();
    const cleanPhone = form.phone.trim();

    if (!cleanName) {
      setError("Please enter your full name.");
      return;
    }
    if (!cleanPhone || cleanPhone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit mobile or WhatsApp number.");
      return;
    }

    const carLabel = selectedVehicle
      ? `${selectedVehicle.brand} ${selectedVehicle.name} (${formatInr(selectedVehicle.dailyRateInr)}/day)`
      : "Best available vehicle";

    const lines = [
      `Hi ${siteConfig.owner} (${siteConfig.name} - Varanasi),`,
      `I would like to book a self-drive car:`,
      ``,
      `• Name: ${cleanName}`,
      `• Phone: ${cleanPhone}`,
      `• Car: ${carLabel}`,
      `• Pickup Hub: ${form.pickupLocation}`,
      form.pickupDate ? `• Pickup Date: ${form.pickupDate}` : null,
      form.returnDate ? `• Return Date: ${form.returnDate}` : null,
      form.notes.trim() ? `• Trip Details: ${form.notes.trim()}` : null,
    ].filter((line): line is string => line !== null);

    const message = lines.join("\n");
    const whatsappUrl = buildWhatsAppUrl(message);

    setSubmittedSummary(message);
    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="rounded-card border border-border bg-surface p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
        WhatsApp Booking Form
      </p>
      <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
        Request Instant Car Availability
      </h2>
      <p className="mt-2 text-sm text-muted">
        Fill in your trip details below—your formatted inquiry opens directly in
        WhatsApp with our Varanasi desk.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-full-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-foreground"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-full-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, fullName: e.target.value }))
                        }
                        placeholder="Your name"
                        className="mt-2 h-11 w-full rounded-button border border-border bg-background px-3.5 text-sm text-foreground placeholder:text-muted focus:border-foreground focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-foreground"
                      >
                        Mobile / WhatsApp Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        placeholder="+91 98XXX XXXXX"
                        className="mt-2 h-11 w-full rounded-button border border-border bg-background px-3.5 text-sm text-foreground placeholder:text-muted focus:border-foreground focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-car"
                        className="block text-xs font-semibold uppercase tracking-wider text-foreground"
                      >
                        Select Vehicle
                      </label>
                      <select
                        id="contact-car"
                        value={form.vehicleId}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, vehicleId: e.target.value }))
                        }
                        className="mt-2 h-11 w-full rounded-button border border-border bg-background px-3.5 text-sm text-foreground focus:border-foreground focus:outline-none"
                      >
                        {FLEET_VEHICLES.map((vehicle) => (
                          <option key={vehicle.id} value={vehicle.id}>
                            {vehicle.brand} {vehicle.name} —{" "}
                            {formatInr(vehicle.dailyRateInr)}/day
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-pickup"
                        className="block text-xs font-semibold uppercase tracking-wider text-foreground"
                      >
                        Pickup Location
                      </label>
                      <select
                        id="contact-pickup"
                        value={form.pickupLocation}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            pickupLocation: e.target.value,
                          }))
                        }
                        className="mt-2 h-11 w-full rounded-button border border-border bg-background px-3.5 text-sm text-foreground focus:border-foreground focus:outline-none"
                      >
                        {PICKUP_LOCATIONS.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-pickup-date"
                        className="block text-xs font-semibold uppercase tracking-wider text-foreground"
                      >
                        Pickup Date
                      </label>
                      <input
                        id="contact-pickup-date"
                        type="date"
                        value={form.pickupDate}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            pickupDate: e.target.value,
                          }))
                        }
                        className="mt-2 h-11 w-full rounded-button border border-border bg-background px-3.5 text-sm text-foreground focus:border-foreground focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-return-date"
                        className="block text-xs font-semibold uppercase tracking-wider text-foreground"
                      >
                        Return Date
                      </label>
                      <input
                        id="contact-return-date"
                        type="date"
                        value={form.returnDate}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            returnDate: e.target.value,
                          }))
                        }
                        className="mt-2 h-11 w-full rounded-button border border-border bg-background px-3.5 text-sm text-foreground focus:border-foreground focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-notes"
                      className="block text-xs font-semibold uppercase tracking-wider text-foreground"
                    >
                      Trip Notes (Optional)
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, notes: e.target.value }))
                      }
                      placeholder="Local Varanasi sightseeing, outstation trip to Ayodhya / Prayagraj, or flight arrival time..."
                      className="mt-2 w-full rounded-button border border-border bg-background p-3.5 text-sm text-foreground placeholder:text-muted focus:border-foreground focus:outline-none"
                    />
                  </div>

                  {error ? (
                    <p
                      role="alert"
                      className="rounded-button border border-accent/40 bg-background px-3.5 py-2.5 text-xs font-medium text-accent"
                    >
                      {error}
                    </p>
                  ) : null}

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      leftIcon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
                    >
                      Send Booking via WhatsApp
                    </Button>
                    <a
                      href={siteConfig.contact.telHref}
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-button border border-border bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:bg-surface-hover"
                    >
                      <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span>Call {siteConfig.contact.displayPhone}</span>
                    </a>
                  </div>
                </form>

                {/* Inline confirmation with direct fallback link */}
                {submittedUrl && submittedSummary ? (
                  <div
                    role="status"
                    className="mt-6 rounded-card border border-border bg-background p-5"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-heading text-sm font-bold text-foreground">
                          WhatsApp message prepared
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          If WhatsApp did not open automatically, click below to
                          launch your pre-filled chat with{" "}
                          {siteConfig.contact.displayPhone}.
                        </p>
                        <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-button border border-border bg-surface p-3 font-sans text-xs leading-relaxed text-foreground">
                          {submittedSummary}
                        </pre>
                        <div className="mt-4 flex flex-wrap gap-3">
                          <a
                            href={submittedUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-10 items-center gap-2 rounded-button bg-foreground px-4 text-xs font-semibold text-background transition-opacity hover:opacity-90"
                          >
                            <MessageCircle className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                            <span>Open in WhatsApp</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
  );
}

/**
 * Dedicated Contact & WhatsApp Booking screen featuring direct phone access
 * (+91 93419 09911), Pandeypur 24x7 hub info, and a structured WhatsApp submission form.
 */
export function ContactPageContent() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-border bg-background py-14 sm:py-16">
        <Container>
          <ScrollReveal>
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-medium tracking-wide text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span>{siteConfig.hours}</span>
              </div>
              <h1 className="font-heading text-4xl font-extrabold tracking-[-0.035em] text-foreground sm:text-5xl">
                Contact <span className="text-accent">Varanasi</span> Desk
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                Call directly or submit the WhatsApp booking form below. Our
                Pandeypur hub responds within minutes, 24 hours a day.
              </p>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Main Split: Direct Contact Info + WhatsApp Form */}
      <section className="py-section bg-background">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left column: Direct Phone, WhatsApp, Pandeypur Hub, Owner */}
            <ScrollReveal className="space-y-4 lg:col-span-5">
              <a
                href={siteConfig.contact.telHref}
                className="group flex items-start gap-4 rounded-card border border-border bg-surface p-6 transition-colors duration-150 hover:border-foreground/25 hover:bg-surface-hover"
              >
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-button border border-border bg-background text-accent">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Direct Phone (24×7)
                  </p>
                  <p className="mt-1 font-heading text-xl font-extrabold tabular-nums text-foreground">
                    {siteConfig.contact.displayPhone}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Tap to call immediately for urgent Airport or Cantt pickups.
                  </p>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                  aria-hidden="true"
                />
              </a>

              <a
                href={buildWhatsAppUrl(
                  "Hi Auto Expert Self Drive Varanasi, I would like to inquire about a self-drive car."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 rounded-card border border-border bg-surface p-6 transition-colors duration-150 hover:border-foreground/25 hover:bg-surface-hover"
              >
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-button border border-border bg-background text-accent">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    WhatsApp Booking Desk
                  </p>
                  <p className="mt-1 font-heading text-xl font-extrabold tabular-nums text-foreground">
                    {siteConfig.contact.displayPhone}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Send DL &amp; Aadhaar photos and receive instant confirmation.
                  </p>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                  aria-hidden="true"
                />
              </a>

              <div className="space-y-5 rounded-card border border-border bg-surface p-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Hub Location
                    </p>
                    <p className="mt-1 font-heading text-base font-bold text-foreground">
                      {siteConfig.hubAddress}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      Also delivering to Lal Bahadur Shastri Airport (Babatpur),
                      Varanasi Cantt Station, Sigra, and Lanka.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-border pt-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Operating Hours
                    </p>
                    <p className="mt-1 text-sm font-semibold text-foreground">
                      {siteConfig.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-border pt-4">
                  <User className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Owner &amp; Fleet Lead
                    </p>
                    <p className="mt-1 text-sm font-semibold text-foreground">
                      {siteConfig.owner}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right column: Interactive WhatsApp Booking / Contact Form */}
            <ScrollReveal delay={0.08} className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-[520px] rounded-card border border-border bg-surface p-8" />
                }
              >
                <ContactFormCard />
              </Suspense>
            </ScrollReveal>
          </div>
        </Container>
      </section>
    </>
  );
}
