import Link from "next/link"
import { Building2 } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-foreground text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Building2 className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-[family-name:var(--font-heading)] text-lg font-bold">
                CBH
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed opacity-70">
              Connecting Cambodian startups and SMEs with investors, collaborators,
              and buyers in one trusted platform.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold">Platform</h4>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/startups" className="text-sm opacity-70 transition-opacity hover:opacity-100">
                  Explore Startups
                </Link>
              </li>
              <li>
                <Link href="/dashboard/register" className="text-sm opacity-70 transition-opacity hover:opacity-100">
                  Register as Startup
                </Link>
              </li>
              <li>
                <Link href="/customer/register" className="text-sm opacity-70 transition-opacity hover:opacity-100">
                  Register as Customer
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-sm opacity-70 transition-opacity hover:opacity-100">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="text-sm opacity-70 transition-opacity hover:opacity-100">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold">Company</h4>
            <ul className="flex flex-col gap-2">
              <li>
                <span className="text-sm opacity-70">About Us</span>
              </li>
              <li>
                <span className="text-sm opacity-70">Careers</span>
              </li>
              <li>
                <span className="text-sm opacity-70">Blog</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold">Contact</h4>
            <ul className="flex flex-col gap-2">
              <li>
                <span className="text-sm opacity-70">
                  hello@cambodianbusinesshub.com
                </span>
              </li>
              <li>
                <span className="text-sm opacity-70">Phnom Penh, Cambodia</span>
              </li>
              <li>
                <span className="text-sm opacity-70">+855 23 456 789</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/10 pt-6 md:flex-row">
          <p className="text-xs opacity-50">
            2026 Cambodian Business Hub. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-xs opacity-50">Privacy Policy</span>
            <span className="text-xs opacity-50">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
