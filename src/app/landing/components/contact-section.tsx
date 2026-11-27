"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useRef, useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Mail, Phone, BookOpen } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa6'
import { FlipContactButton } from '@/components/flip-contact-button'
import { CONTACT, whatsappLink } from '@/lib/contact'
import {
  landingBadgeClass,
  landingContainer,
  landingHeadingClass,
  landingLeadClass,
  landingSectionIntro,
  landingSectionPadding,
} from './landing-shared'

const contactFormSchema = z.object({
  firstName: z.string().min(2, {
    message: "First name must be at least 2 characters.",
  }),
  lastName: z.string().min(2, {
    message: "Last name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  subject: z.string().min(5, {
    message: "Subject must be at least 5 characters.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
})

export function ContactSection() {
  const form = useForm<z.infer<typeof contactFormSchema>>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      subject: "",
      message: "",
    },
  })

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")
  const honeypotRef = useRef<HTMLInputElement>(null)

  async function onSubmit(values: z.infer<typeof contactFormSchema>) {
    setStatus("sending")
    setErrorMessage("")
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypotRef.current?.value ?? "" }),
      })
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (!response.ok || !result.ok) throw new Error(result.error || "Something went wrong.")
      setStatus("sent")
      form.reset()
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong.")
      setStatus("error")
    }
  }

  return (
    <section id="contact" className={`section-map-shell relative scroll-mt-20 overflow-hidden bg-muted/35 ${landingSectionPadding}`}>
      <div aria-hidden="true" className="section-map-bg absolute inset-0" />
      <div aria-hidden="true" className="section-map-tint absolute inset-0" />
      <div className={`${landingContainer} relative z-10`}>
        <div className={landingSectionIntro}>
          <Badge variant="outline" className={landingBadgeClass}>Get In Touch</Badge>
          <h2 className={landingHeadingClass}>
            Need help or have questions?
          </h2>
          <p className={landingLeadClass}>
            Our team is here to help with personal care products and hospital care supplies. Choose the best way to reach out to us.
          </p>
        </div>

        <div className="grid gap-4 sm:gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {/* Contact Options */}
          <div className="space-y-4 sm:space-y-6 order-2 lg:order-1">
            <Card className="bg-primary/25">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-primary" />
                  Contact Us
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1.5">
                  <a href={CONTACT.telHref} className="block text-2xl font-bold tracking-tight transition-colors hover:text-primary">
                    {CONTACT.phoneDisplay}
                  </a>
                  <a href={CONTACT.emailHref} className="block break-all text-sm text-muted-foreground transition-colors hover:text-primary">
                    {CONTACT.email}
                  </a>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <FlipContactButton
                    href={CONTACT.telHref}
                    label="Call"
                    icon={Phone}
                    ariaLabel={`Call ${CONTACT.phoneDisplay}`}
                  />
                  <FlipContactButton
                    href={whatsappLink("Hello Prodigy Healthcare, I have an enquiry.")}
                    label="WhatsApp"
                    icon={FaWhatsapp}
                    ariaLabel={`WhatsApp ${CONTACT.phoneDisplay}`}
                    external
                    backClassName="bg-[#25D366] text-white"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  Health Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-3">
                  Browse our health information library for practical guidance on everyday wellness.
                </p>
                <Button variant="outline" size="sm" className="cursor-pointer" asChild>
                  <a href="/health-library">
                    View Health Library
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5" />
                  Send us a message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    {/* Honeypot: hidden from people, filled in by spam bots */}
                    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                      <label htmlFor="contact-website">Website</label>
                      <input id="contact-website" ref={honeypotRef} type="text" name="website" tabIndex={-1} autoComplete="off" />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First name</FormLabel>
                            <FormControl>
                              <Input placeholder="John" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last name</FormLabel>
                            <FormControl>
                              <Input placeholder="Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="john@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="subject"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Subject</FormLabel>
                          <FormControl>
                            <Input placeholder="Product enquiry, order, hospital supply quote..." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell us how we can help you..."
                              rows={10}
                              className="min-h-50"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full cursor-pointer" disabled={status === "sending"}>
                      {status === "sending" ? "Sending..." : "Send Message"}
                    </Button>
                    <div aria-live="polite">
                      {status === "sent" ? (
                        <p className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm">
                          Thank you. Your message has been sent and we'll get back to you soon.
                        </p>
                      ) : null}
                      {status === "error" ? (
                        <p className="rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm">
                          {errorMessage} Please call or WhatsApp us on{" "}
                          <a href={CONTACT.telHref} className="font-semibold underline">{CONTACT.phoneDisplay}</a>, or email{" "}
                          <a href={CONTACT.emailHref} className="font-semibold underline">{CONTACT.email}</a>.
                        </p>
                      ) : null}
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
