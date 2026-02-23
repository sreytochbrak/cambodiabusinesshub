"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Building2, CheckCircle2, Loader2, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { industries, fundingStages } from "@/lib/data"

export default function RegisterPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleRegister = () => {
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 1500)
  }

  if (submitted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="w-full max-w-lg text-center">
          <div className="rounded-xl border border-border bg-card p-10">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-secondary/10">
              <CheckCircle2 className="h-10 w-10 text-secondary" />
            </div>
            <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground">
              Registration Submitted!
            </h1>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Your startup profile has been submitted for admin verification.
              Our team will review your documents and approve your listing within 2-3
              business days. Your business will appear publicly once approved.
            </p>
            <div className="mt-6 rounded-lg border border-border bg-muted/50 p-4 text-left">
              <h3 className="text-sm font-semibold text-foreground">
                What happens next?
              </h3>
              <ul className="mt-2 flex flex-col gap-2">
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">
                    1
                  </span>
                  Your submission is reviewed by our admin verification team
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">
                    2
                  </span>
                  Once approved, your business appears on the public Explore page
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">
                    3
                  </span>
                  Start receiving connection requests from customers and investors
                </li>
              </ul>
            </div>
            <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button onClick={() => router.push("/dashboard/overview")} className="gap-2">
                Go to Dashboard
              </Button>
              <Link href="/startups">
                <Button variant="outline">Browse Startups</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-2xl">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Building2 className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">
              Cambodian Business Hub
            </span>
          </Link>
        </div>

        <div className="rounded-xl border border-border bg-card p-8">
          {/* Progress Steps */}
          <div className="mb-8 flex items-center justify-center gap-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                    step >= s
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {s}
                </div>
                {s < 3 && (
                  <div
                    className={`h-0.5 w-12 ${
                      step > s ? "bg-primary" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Step 1: Business Info */}
          {step === 1 && (
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground">
                Business Information
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Tell us about your startup
              </p>

              <div className="mt-6 flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="businessName">Business Name</Label>
                  <Input id="businessName" placeholder="Your startup name" />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="tagline">Tagline</Label>
                  <Input
                    id="tagline"
                    placeholder="A short description of what you do"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <Label>Industry</Label>
                    <Select>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent>
                        {industries.map((industry) => (
                          <SelectItem key={industry} value={industry}>
                            {industry}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label>Funding Stage</Label>
                    <Select>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select stage" />
                      </SelectTrigger>
                      <SelectContent>
                        {fundingStages.map((stage) => (
                          <SelectItem key={stage} value={stage}>
                            {stage}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your startup, its mission, and services..."
                    rows={4}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" placeholder="e.g., Phnom Penh" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="website">Website</Label>
                    <Input id="website" placeholder="yourstartup.com" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Founder & Contacts */}
          {step === 2 && (
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground">
                Founder & Contact Structure
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Define who receives each type of business request
              </p>

              <div className="mt-6 flex flex-col gap-6">
                {/* Founder */}
                <div className="rounded-lg border border-border p-4">
                  <h3 className="mb-3 text-sm font-semibold text-foreground">
                    Founder / CEO
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="founderName">Full Name</Label>
                      <Input id="founderName" placeholder="Founder name" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="founderEmail">Email</Label>
                      <Input
                        id="founderEmail"
                        type="email"
                        placeholder="founder@company.com"
                      />
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Receives: Investment inquiries, Board-level requests
                  </p>
                </div>

                {/* Marketing Lead */}
                <div className="rounded-lg border border-border p-4">
                  <h3 className="mb-3 text-sm font-semibold text-foreground">
                    Marketing Lead
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="marketingName">Full Name</Label>
                      <Input id="marketingName" placeholder="Marketing lead name" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="marketingEmail">Email</Label>
                      <Input
                        id="marketingEmail"
                        type="email"
                        placeholder="marketing@company.com"
                      />
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Receives: Collaboration requests, Partnership inquiries
                  </p>
                </div>

                {/* Sales Contact */}
                <div className="rounded-lg border border-border p-4">
                  <h3 className="mb-3 text-sm font-semibold text-foreground">
                    Sales Contact
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="salesName">Full Name</Label>
                      <Input id="salesName" placeholder="Sales contact name" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="salesEmail">Email</Label>
                      <Input
                        id="salesEmail"
                        type="email"
                        placeholder="sales@company.com"
                      />
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Receives: Customer inquiries, Purchase requests
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Verification & Account */}
          {step === 3 && (
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground">
                Verification & Account
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Upload documents for eKYC verification and create your account
              </p>

              <div className="mt-6 flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <Label>Business Registration Document</Label>
                  <div className="flex h-28 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border transition-colors hover:border-primary/30 hover:bg-muted/50">
                    <Upload className="mb-2 h-6 w-6 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      Click to upload or drag and drop
                    </span>
                    <span className="text-xs text-muted-foreground">
                      PDF, JPG, PNG up to 10MB
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label>ID Document (Founder)</Label>
                  <div className="flex h-28 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border transition-colors hover:border-primary/30 hover:bg-muted/50">
                    <Upload className="mb-2 h-6 w-6 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      Click to upload or drag and drop
                    </span>
                    <span className="text-xs text-muted-foreground">
                      PDF, JPG, PNG up to 10MB
                    </span>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="accEmail">Account Email</Label>
                    <Input
                      id="accEmail"
                      type="email"
                      placeholder="you@company.com"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="accPassword">Password</Label>
                    <Input
                      id="accPassword"
                      type="password"
                      placeholder="Create a secure password"
                    />
                  </div>
                </div>

                <div className="rounded-lg border border-border bg-muted/50 p-4">
                  <h4 className="text-sm font-semibold text-foreground">
                    Choose Your Plan
                  </h4>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <label className="flex cursor-pointer items-start gap-3 rounded-lg border-2 border-primary bg-primary/5 p-3">
                      <input
                        type="radio"
                        name="plan"
                        defaultChecked
                        className="mt-0.5"
                      />
                      <div>
                        <span className="text-sm font-semibold text-foreground">
                          Freemium
                        </span>
                        <p className="text-xs text-muted-foreground">
                          Basic listing, free forever
                        </p>
                      </div>
                    </label>
                    <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-3">
                      <input type="radio" name="plan" className="mt-0.5" />
                      <div>
                        <span className="text-sm font-semibold text-foreground">
                          Pro - $29/mo
                        </span>
                        <p className="text-xs text-muted-foreground">
                          Priority listing & analytics
                        </p>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="mt-8 flex items-center justify-between">
            {step > 1 ? (
              <Button variant="outline" onClick={() => setStep(step - 1)}>
                Back
              </Button>
            ) : (
              <Link href="/dashboard">
                <Button variant="outline">Already have an account?</Button>
              </Link>
            )}
            {step < 3 ? (
              <Button onClick={() => setStep(step + 1)}>Continue</Button>
            ) : (
              <Button onClick={handleRegister} disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Registering...
                  </>
                ) : (
                  "Register Startup"
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
