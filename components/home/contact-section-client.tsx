"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowRight, Check, MessageCircle, Loader2 } from "lucide-react"
import { contact } from "@/lib/site-data"
import { cn } from "@/lib/utils"
import { addPageMessage } from "@/lib/whatsapp"

const translations = {
  en: {
    services: [
      "Boats",
      "Houses",
      "Groups & events",
      "Concierge",
      "Private Chef",
      "Bachelor/Bachelorette",
    ],
    contact: "Contact",
    title: "Tell us about your vision",
    description: "Tell us how you envision your next escape. We will take care of the rest, ensuring the flawless execution of your itinerary so you can simply enjoy the experience at your own pace.",
    thankYou: "Thank you.",
    successMsg: "Your request has reached our concierge. We will be in touch shortly with a tailored proposal. Everything is handled from here.",
    step1: "Step 01 — The Journey",
    step2: "Step 02 — Your Details",
    serviceOfInterest: "Service of interest *",
    selectServiceError: "Select at least one service.",
    startDate: "Travel start date *",
    endDate: "Travel end date *",
    selectStartDateError: "Please select a start date.",
    selectEndDateError: "Please select an end date.",
    invalidDateRangeError: "End date must be on or after start date.",
    invalidPastDateError: "Start date cannot be in the past.",
    continue: "Continue",
    name: "Name *",
    lastName: "Last Name *",
    phone: "Phone number *",
    email: "E-mail *",
    message: "Message",
    required: "Required",
    back: "Back",
    requestQuote: "Request a Quote",
    whatsappFallback: "Prefer WhatsApp? Speak with our concierge."
  },
  es: {
    services: [
      "Lanchas y Yates",
      "Villas y Casas",
      "Grupos y Eventos",
      "Concierge",
      "Chef Privado",
      "Despedidas de soltero/a",
    ],
    contact: "Contacto",
    title: "Cuéntanos sobre tu visión",
    description: "Cuéntanos cómo imaginas tu próxima escapada. Nosotros nos encargaremos del resto, asegurando la ejecución impecable de tu itinerario para que puedas disfrutar de la experiencia a tu propio ritmo.",
    thankYou: "Gracias.",
    successMsg: "Tu solicitud ha llegado a nuestro concierge. Nos pondremos en contacto pronto con una propuesta a medida. Nos encargamos de todo a partir de aquí.",
    step1: "Paso 01 — El Viaje",
    step2: "Paso 02 — Tus Datos",
    serviceOfInterest: "Servicio de interés *",
    selectServiceError: "Selecciona al menos un servicio.",
    startDate: "Fecha de inicio del viaje *",
    endDate: "Fecha de fin del viaje *",
    selectStartDateError: "Por favor selecciona la fecha de inicio.",
    selectEndDateError: "Por favor selecciona la fecha de fin.",
    invalidDateRangeError: "La fecha de fin debe ser igual o posterior a la fecha de inicio.",
    invalidPastDateError: "La fecha de inicio no puede ser anterior a hoy.",
    continue: "Continuar",
    name: "Nombre *",
    lastName: "Apellido *",
    phone: "Número de teléfono *",
    email: "Correo electrónico *",
    message: "Mensaje",
    required: "Requerido",
    back: "Atrás",
    requestQuote: "Solicitar Presupuesto",
    whatsappFallback: "¿Prefieres WhatsApp? Habla con nuestro concierge."
  }
}

function getTodayString() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

const inputBase =
  "w-full border-0 border-b border-[color:var(--color-border-dark)] bg-transparent py-3 font-sans text-sm text-[var(--color-warm-white)] placeholder:text-[var(--color-warm-white)]/40 focus:border-[var(--color-sand)] focus:outline-none focus:ring-0 transition-colors"
const labelBase =
  "block font-sans text-[0.66rem] font-medium uppercase tracking-[0.2em] text-[var(--color-crystal-water)]"
const fieldGap = "flex flex-col gap-2"

export function ContactSectionClient({ whatsappUrl, locale = "en" }: { whatsappUrl?: string, locale?: "en" | "es" }) {
  const t = translations[locale]
  const todayStr = getTodayString()
  const [step, setStep] = useState<1 | 2>(1)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "+57 ",
    email: "",
    services: [] as string[],
    startDate: "",
    endDate: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")

  const set = (key: keyof typeof form, value: any) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: "" }))
  }

  const handleStartDateChange = (val: string) => {
    setForm((prev) => {
      const next = { ...prev, startDate: val }
      if (prev.endDate && prev.endDate < val) {
        next.endDate = val
      }
      return next
    })
    setErrors((e) => ({ ...e, startDate: "", endDate: "" }))
  }

  const handleEndDateChange = (val: string) => {
    setForm((prev) => ({ ...prev, endDate: val }))
    setErrors((e) => ({ ...e, endDate: "" }))
  }

  const toggleService = (service: string) => {
    setForm((f) => ({
      ...f,
      services: f.services.includes(service)
        ? f.services.filter((s) => s !== service)
        : [...f.services, service],
    }))
    setErrors((e) => ({ ...e, services: "" }))
  }

  const validateStep1 = () => {
    const next: Record<string, string> = {}
    if (form.services.length === 0) {
      next.services = t.selectServiceError
    }
    if (!form.startDate) {
      next.startDate = t.selectStartDateError
    } else if (form.startDate < todayStr) {
      next.startDate = t.invalidPastDateError
    }

    if (!form.endDate) {
      next.endDate = t.selectEndDateError
    } else if (form.startDate && form.endDate < form.startDate) {
      next.endDate = t.invalidDateRangeError
    }

    setErrors(next)
    return Object.keys(next).length === 0
  }

  const validateStep2 = () => {
    const next: Record<string, string> = {}
    if (!form.firstName.trim()) next.firstName = t.required
    if (!form.lastName.trim()) next.lastName = t.required
    if (!form.phone.trim() || form.phone.trim() === "+57") next.phone = t.required
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = t.required
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateStep2()) return
    setIsSubmitting(true)
    setSubmitError("")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })

      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || "Error al enviar la solicitud.")
      }

      setSubmitted(true)
    } catch (err: any) {
      console.error(err)
      setSubmitError(locale === "es" ? "Hubo un problema al enviar la solicitud. Por favor intenta de nuevo o escríbenos por WhatsApp." : "There was a problem sending your request. Please try again or reach out via WhatsApp.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="bg-[var(--color-blue-gray)] py-24 md:py-40">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-0 px-0 lg:grid-cols-2">
        {/* Editorial imagery */}
        <div className="relative hidden min-h-[520px] overflow-hidden lg:flex items-center justify-center p-8">
          <Image
            src="/millan/yacht-mangrove.jpg"
            alt="A guest relaxing on a Millan Experiences yacht by the mangroves."
            fill
            sizes="50vw"
            className="object-contain"
          />
          <div className="absolute inset-0 bg-[var(--color-deep-sea)]/10" />
        </div>

        {/* Form panel */}
        <div className="bg-[var(--color-deep-sea)] px-6 py-16 text-[var(--color-warm-white)] sm:px-10 md:px-14 md:py-20">
          <p className="eyebrow text-[var(--color-sand)]">{t.contact}</p>
          <h2 className="mt-5 font-serif text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.05]">
            {t.title}
          </h2>
          <p className="mt-6 max-w-md font-sans text-sm font-light leading-relaxed text-[var(--color-warm-white)]/80">
            {t.description}
          </p>

          {submitted ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-12 border border-[color:var(--color-border-dark)] p-8"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-sand)] text-[var(--color-deep-sea)]">
                <Check className="h-6 w-6" strokeWidth={1.5} />
              </span>
              <h3 className="mt-6 font-serif text-2xl">{t.thankYou}</h3>
              <p className="mt-3 max-w-sm font-sans text-sm font-light leading-relaxed text-[var(--color-warm-white)]/80">
                {t.successMsg}
              </p>
            </div>
          ) : (
            <>
              {/* Step indicator */}
              <div className="mt-10 flex items-center gap-4 font-sans text-[0.66rem] uppercase tracking-[0.2em]">
                <span className={cn(step === 1 ? "text-[var(--color-sand)]" : "text-[var(--color-warm-white)]/50")}>
                  {t.step1}
                </span>
                <span className="h-px flex-1 bg-[color:var(--color-border-dark)]" />
                <span className={cn(step === 2 ? "text-[var(--color-sand)]" : "text-[var(--color-warm-white)]/50")}>
                  {t.step2}
                </span>
              </div>

              <form onSubmit={onSubmit} className="mt-10" noValidate>
                {step === 1 ? (
                  <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                    
                    <div className={cn(fieldGap, "sm:col-span-2")}>
                      <label className={labelBase}>
                        {t.serviceOfInterest}
                      </label>
                      <div className="grid grid-cols-1 gap-y-4 sm:grid-cols-2 pt-2">
                        {t.services.map((service) => (
                          <label key={service} className="flex items-center gap-3 font-sans text-[13px] text-[var(--color-warm-white)] cursor-pointer">
                            <div className="relative flex items-center justify-center">
                              <input
                                type="checkbox"
                                checked={form.services.includes(service)}
                                onChange={() => toggleService(service)}
                                className="peer h-4 w-4 appearance-none rounded-sm border border-[var(--color-warm-white)]/30 bg-transparent checked:border-[var(--color-sand)] checked:bg-[var(--color-sand)] focus:outline-none focus:ring-1 focus:ring-[var(--color-sand)] focus:ring-offset-1 focus:ring-offset-[var(--color-deep-sea)]"
                              />
                              <Check className="pointer-events-none absolute h-3 w-3 text-[var(--color-deep-sea)] opacity-0 peer-checked:opacity-100" strokeWidth={3} />
                            </div>
                            {service}
                          </label>
                        ))}
                      </div>
                      {errors.services && <FieldError id="services" message={errors.services} />}
                    </div>

                    <div className={fieldGap}>
                      <label htmlFor="startDate" className={labelBase}>{t.startDate}</label>
                      <input
                        id="startDate"
                        type="date"
                        min={todayStr}
                        value={form.startDate}
                        onChange={(e) => handleStartDateChange(e.target.value)}
                        className={cn(inputBase, "[color-scheme:dark]", errors.startDate && "border-b border-[#EA4335]")}
                        aria-invalid={!!errors.startDate}
                      />
                      {errors.startDate && <FieldError id="startDate" message={errors.startDate} />}
                    </div>

                    <div className={fieldGap}>
                      <label htmlFor="endDate" className={labelBase}>{t.endDate}</label>
                      <input
                        id="endDate"
                        type="date"
                        min={form.startDate || todayStr}
                        value={form.endDate}
                        onChange={(e) => handleEndDateChange(e.target.value)}
                        className={cn(inputBase, "[color-scheme:dark]", errors.endDate && "border-b border-[#EA4335]")}
                        aria-invalid={!!errors.endDate}
                      />
                      {errors.endDate && <FieldError id="endDate" message={errors.endDate} />}
                    </div>

                    <div className="sm:col-span-2 mt-4">
                      <button
                        type="button"
                        onClick={() => validateStep1() && setStep(2)}
                        className="group/next inline-flex items-center gap-2.5 bg-[var(--color-sand)] px-7 py-3.5 font-sans text-[0.72rem] font-medium uppercase tracking-[0.22em] text-[var(--color-deep-sea)] transition-colors hover:bg-[var(--color-warm-white)] cursor-pointer"
                      >
                        {t.continue}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/next:translate-x-1" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                    <div className={fieldGap}>
                      <label htmlFor="firstName" className={labelBase}>{t.name}</label>
                      <input
                        id="firstName"
                        type="text"
                        value={form.firstName}
                        onChange={(e) => set("firstName", e.target.value)}
                        className={inputBase}
                        aria-invalid={!!errors.firstName}
                      />
                      {errors.firstName && <FieldError id="firstName" message={errors.firstName} />}
                    </div>

                    <div className={fieldGap}>
                      <label htmlFor="lastName" className={labelBase}>{t.lastName}</label>
                      <input
                        id="lastName"
                        type="text"
                        value={form.lastName}
                        onChange={(e) => set("lastName", e.target.value)}
                        className={inputBase}
                        aria-invalid={!!errors.lastName}
                      />
                      {errors.lastName && <FieldError id="lastName" message={errors.lastName} />}
                    </div>

                    <div className={fieldGap}>
                      <label htmlFor="phone" className={labelBase}>{t.phone}</label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => set("phone", e.target.value)}
                        className={inputBase}
                        aria-invalid={!!errors.phone}
                      />
                      {errors.phone && <FieldError id="phone" message={errors.phone} />}
                    </div>

                    <div className={fieldGap}>
                      <label htmlFor="email" className={labelBase}>{t.email}</label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => set("email", e.target.value)}
                        className={inputBase}
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && <FieldError id="email" message={errors.email} />}
                    </div>

                    <div className={cn(fieldGap, "sm:col-span-2")}>
                      <label htmlFor="message" className={labelBase}>{t.message}</label>
                      <textarea
                        id="message"
                        rows={3}
                        value={form.message}
                        onChange={(e) => set("message", e.target.value)}
                        className={cn(inputBase, "resize-none")}
                      />
                    </div>

                    {submitError && (
                      <div className="sm:col-span-2 text-xs text-[#EA4335] bg-[#EA4335]/10 p-3 border border-[#EA4335]/20">
                        {submitError}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-4 sm:col-span-2 mt-4">
                      <button
                        type="button"
                        disabled={isSubmitting}
                        onClick={() => setStep(1)}
                        className="font-sans text-[0.7rem] uppercase tracking-[0.2em] text-[var(--color-warm-white)]/70 underline-offset-4 hover:underline disabled:opacity-50"
                      >
                        {t.back}
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group/submit inline-flex items-center gap-2.5 bg-[var(--color-sand)] px-7 py-3.5 font-sans text-[0.72rem] font-medium uppercase tracking-[0.22em] text-[var(--color-deep-sea)] transition-colors hover:bg-[var(--color-warm-white)] disabled:opacity-75 cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            {locale === "es" ? "Enviando..." : "Sending..."}
                          </>
                        ) : (
                          <>
                            {t.requestQuote}
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/submit:translate-x-1" strokeWidth={1.5} />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </>
          )}

          <a
            href={whatsappUrl || contact.whatsapp}
            data-whatsapp={whatsappUrl || contact.whatsapp}
            onClick={addPageMessage}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 font-sans text-xs font-light tracking-[0.06em] text-[var(--color-crystal-water)] hover:text-[var(--color-sand)]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
            {t.whatsappFallback}
          </a>
        </div>
      </div>
    </section>
  )
}

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={`${id}-error`} role="alert" className="font-sans text-xs text-[var(--color-sand)]">
      {message}
    </p>
  )
}
