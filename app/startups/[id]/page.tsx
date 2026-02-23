"use client"

import { useState } from "react"
import { notFound } from "next/navigation"
import Link from "next/link"
import {
  ArrowLeft,
  BadgeCheck,
  Briefcase,
  Calendar,
  DollarSign,
  ExternalLink,
  Globe,
  Handshake,
  MapPin,
  ShoppingCart,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ConnectionModal } from "@/components/connection-modal"
import { startups } from "@/lib/data"

type Purpose = "Collaborate" | "Invest" | "Become Customer"

function ProfileContent({ id }: { id: string }) {
  const startup = startups.find((s) => s.id === id)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalPurpose, setModalPurpose] = useState<Purpose>("Collaborate")

  if (!startup) {
    notFound()
  }

  const openModal = (purpose: Purpose) => {
    setModalPurpose(purpose)
    setModalOpen(true)
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />

      <main className="flex-1">
        {/* Back nav */}
        <div className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-3 lg:px-8">
            <Link
              href="/startups"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Startups
            </Link>
          </div>
        </div>

        {/* Profile Header */}
        <section className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-14">
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 font-[family-name:var(--font-heading)] text-xl font-bold text-primary md:h-20 md:w-20 md:text-2xl">
                  {startup.logo}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground md:text-3xl">
                      {startup.name}
                    </h1>
                    {startup.verified && (
                      <BadgeCheck className="h-6 w-6 text-secondary" />
                    )}
                  </div>
                  <p className="mt-1 text-muted-foreground">{startup.tagline}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {startup.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      Founded {startup.founded}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" />
                      {startup.employees} employees
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <Badge variant="outline">{startup.industry}</Badge>
                    <Badge variant="outline">{startup.fundingStage}</Badge>
                    {startup.verified && (
                      <Badge
                        variant="secondary"
                        className="gap-1 bg-secondary/10 text-secondary"
                      >
                        <BadgeCheck className="h-3 w-3" />
                        Verified
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={`https://${startup.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex"
                >
                  <Button variant="outline" size="sm" className="gap-2">
                    <Globe className="h-4 w-4" />
                    Website
                    <ExternalLink className="h-3 w-3" />
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="flex flex-col gap-8 lg:col-span-2">
              {/* About */}
              <section className="rounded-xl border border-border bg-card p-6">
                <h2 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
                  About
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {startup.description}
                </p>
              </section>

              {/* Services */}
              <section className="rounded-xl border border-border bg-card p-6">
                <h2 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
                  Services
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {startup.services.map((service) => (
                    <div
                      key={service}
                      className="flex items-center gap-3 rounded-lg border border-border bg-muted/50 p-3"
                    >
                      <Briefcase className="h-4 w-4 shrink-0 text-primary" />
                      <span className="text-sm text-foreground">{service}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Team */}
              <section className="rounded-xl border border-border bg-card p-6">
                <h2 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
                  Team
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {startup.team.map((member) => (
                    <div
                      key={member.name}
                      className="flex flex-col items-center rounded-lg border border-border p-4 text-center"
                    >
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 font-[family-name:var(--font-heading)] text-sm font-bold text-primary">
                        {member.image}
                      </div>
                      <h3 className="mt-3 text-sm font-semibold text-foreground">
                        {member.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">{member.role}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar - Connection Buttons */}
            <div className="flex flex-col gap-4">
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
                  Connect with {startup.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Send a structured request directly to the right department
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <Button
                    className="w-full justify-start gap-3"
                    onClick={() => openModal("Collaborate")}
                  >
                    <Handshake className="h-5 w-5" />
                    Collaborate
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-3 border-secondary/30 text-secondary hover:bg-secondary/10 hover:text-secondary"
                    onClick={() => openModal("Invest")}
                  >
                    <DollarSign className="h-5 w-5" />
                    Invest
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-3"
                    onClick={() => openModal("Become Customer")}
                  >
                    <ShoppingCart className="h-5 w-5" />
                    Become Customer
                  </Button>
                </div>
              </div>

              {/* Quick Info */}
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="mb-4 text-sm font-semibold text-foreground">
                  Quick Info
                </h3>
                <dl className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <dt className="text-sm text-muted-foreground">Industry</dt>
                    <dd className="text-sm font-medium text-foreground">
                      {startup.industry}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-sm text-muted-foreground">Funding Stage</dt>
                    <dd className="text-sm font-medium text-foreground">
                      {startup.fundingStage}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-sm text-muted-foreground">Location</dt>
                    <dd className="text-sm font-medium text-foreground">
                      {startup.location}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-sm text-muted-foreground">Founded</dt>
                    <dd className="text-sm font-medium text-foreground">
                      {startup.founded}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-sm text-muted-foreground">Team Size</dt>
                    <dd className="text-sm font-medium text-foreground">
                      {startup.employees}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />

      <ConnectionModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        purpose={modalPurpose}
        startupName={startup.name}
      />
    </div>
  )
}

export default function StartupProfilePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = React.use(params)
  return <ProfileContent id={id} />
}

import React from "react"
