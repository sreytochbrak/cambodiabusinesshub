import Link from "next/link"
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Building2,
  Check,
  GraduationCap,
  Heart,
  Landmark,
  Leaf,
  Monitor,
  Quote,
  ShoppingBag,
  Sprout,
  Star,
  UserPlus,
  Users,
  UtensilsCrossed,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { startups, testimonials } from "@/lib/data"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

const categoryIcons: Record<string, React.ReactNode> = {
  Technology: <Monitor className="h-6 w-6" />,
  "Food & Beverage": <UtensilsCrossed className="h-6 w-6" />,
  Education: <GraduationCap className="h-6 w-6" />,
  Finance: <Landmark className="h-6 w-6" />,
  Retail: <ShoppingBag className="h-6 w-6" />,
  Healthcare: <Heart className="h-6 w-6" />,
  Agriculture: <Sprout className="h-6 w-6" />,
  "Real Estate": <Building2 className="h-6 w-6" />,
}

const categoriesData = [
  { name: "Technology", count: 42 },
  { name: "Food & Beverage", count: 28 },
  { name: "Education", count: 19 },
  { name: "Finance", count: 31 },
  { name: "Retail", count: 15 },
  { name: "Healthcare", count: 12 },
  { name: "Agriculture", count: 22 },
  { name: "Real Estate", count: 9 },
]

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />


      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border bg-card">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-primary)/0.05,transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,var(--color-secondary)/0.05,transparent_50%)]" />
          <div className="relative mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-32">
            <div className="mx-auto max-w-3xl text-center">
              <Badge
                variant="outline"
                className="mb-6 border-primary/20 bg-primary/5 px-4 py-1.5 text-primary"
              >
                <Leaf className="mr-1.5 h-3.5 w-3.5" />
                Cambodia{"'"}s Startup Ecosystem
              </Badge>
              <h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold leading-tight tracking-tight text-foreground text-balance md:text-5xl lg:text-6xl">
                Connecting Cambodian Startups with Real Opportunities
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
                Find investors, collaborators, and buyers in one trusted platform.
                Build meaningful business connections that drive growth across
                Cambodia.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/startups">
                  <Button size="lg" className="gap-2">
                    Explore Startups
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/dashboard/register">
                  <Button size="lg" variant="outline" className="gap-2">
                    Register as Startup
                  </Button>
                </Link>
                <Link href="/customer/register">
                  <Button size="lg" variant="outline" className="gap-2">
                    Register as Customer
                  </Button>
                </Link>
              </div>
              <div className="mt-10 flex items-center justify-center gap-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" />
                  <span>200+ Startups</span>
                </div>
                <div className="flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4 text-secondary" />
                  <span>Verified Profiles</span>
                </div>
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-primary" />
                  <span>Real Connections</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="border-b border-border bg-background py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground md:text-4xl">
                How It Works
              </h2>
              <p className="mt-3 text-muted-foreground">
                Three simple steps to start building valuable business connections
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  step: "01",
                  icon: <UserPlus className="h-6 w-6 text-primary" />,
                  title: "Create Profile",
                  description:
                    "Register your startup with detailed business information, services, and team contacts.",
                },
                {
                  step: "02",
                  icon: <BadgeCheck className="h-6 w-6 text-secondary" />,
                  title: "Get Verified",
                  description:
                    "Submit documents for eKYC verification. Verified startups get priority visibility and trust.",
                },
                {
                  step: "03",
                  icon: <Users className="h-6 w-6 text-primary" />,
                  title: "Receive Connections",
                  description:
                    "Get structured business requests directly to the right department in your team.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="group relative rounded-xl border border-border bg-card p-8 transition-shadow hover:shadow-md"
                >
                  <div className="mb-4 text-xs font-bold tracking-widest text-primary/40">
                    STEP {item.step}
                  </div>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                    {item.icon}
                  </div>
                  <h3 className="mb-2 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Startups */}
        <section className="border-b border-border bg-card py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mb-14 flex items-end justify-between">
              <div>
                <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground md:text-4xl">
                  Featured Startups
                </h2>
                <p className="mt-3 text-muted-foreground">
                  Discover verified Cambodian startups ready for business
                </p>
              </div>
              <Link href="/startups" className="hidden md:block">
                <Button variant="outline" className="gap-2">
                  View All
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {startups.slice(0, 3).map((startup) => (
                <Link
                  key={startup.id}
                  href={`/startups/${startup.id}`}
                  className="group rounded-xl border border-border bg-background p-6 transition-all hover:border-primary/20 hover:shadow-md"
                >
                  <div className="mb-4 flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 font-[family-name:var(--font-heading)] text-sm font-bold text-primary">
                      {startup.logo}
                    </div>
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
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground group-hover:text-primary">
                    {startup.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {startup.tagline}
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {startup.industry}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {startup.fundingStage}
                    </Badge>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-8 text-center md:hidden">
              <Link href="/startups">
                <Button variant="outline" className="gap-2">
                  View All Startups
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="border-b border-border bg-background py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground md:text-4xl">
                Browse by Category
              </h2>
              <p className="mt-3 text-muted-foreground">
                Explore startups across key industries in Cambodia
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {categoriesData.map((category) => (
                <Link
                  key={category.name}
                  href={`/startups?industry=${encodeURIComponent(category.name)}`}
                  className="group flex flex-col items-center rounded-xl border border-border bg-card p-6 text-center transition-all hover:border-primary/20 hover:shadow-md"
                >
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    {categoryIcons[category.name]}
                  </div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {category.count} startups
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="border-b border-border bg-card py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground md:text-4xl">
                Trusted by Business Leaders
              </h2>
              <p className="mt-3 text-muted-foreground">
                Hear from founders and investors who found success on our platform
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="rounded-xl border border-border bg-background p-6"
                >
                  <Quote className="mb-4 h-8 w-8 text-primary/20" />
                  <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                    {testimonial.content}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      {testimonial.image}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section
          id="pricing"
          className="border-b border-border bg-background py-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground md:text-4xl">
                Simple, Transparent Pricing
              </h2>
              <p className="mt-3 text-muted-foreground">
                Start free and upgrade when you need more visibility and insights
              </p>
            </div>

            <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
              {/* Free Plan */}
              <div className="rounded-xl border border-border bg-card p-8">
                <div className="mb-6">
                  <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground">
                    Freemium
                  </h3>
                  <div className="mt-2 flex items-baseline gap-1">
                    <span className="font-[family-name:var(--font-heading)] text-4xl font-bold text-foreground">
                      $0
                    </span>
                    <span className="text-sm text-muted-foreground">/ month</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Perfect for startups just getting started
                  </p>
                </div>
                <ul className="mb-8 flex flex-col gap-3">
                  {[
                    "Basic startup listing",
                    "Company profile page",
                    "Receive connection requests",
                    "Limited exposure",
                    "Basic team contacts",
                  ].map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                      <Check className="h-4 w-4 shrink-0 text-secondary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href="/dashboard/register">
                  <Button variant="outline" className="w-full">
                    Get Started Free
                  </Button>
                </Link>
              </div>

              {/* Pro Plan */}
              <div className="relative rounded-xl border-2 border-primary bg-card p-8">
                <div className="absolute -top-3 right-6">
                  <Badge className="gap-1 bg-primary text-primary-foreground">
                    <Star className="h-3 w-3" />
                    Popular
                  </Badge>
                </div>
                <div className="mb-6">
                  <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground">
                    Pro
                  </h3>
                  <div className="mt-2 flex items-baseline gap-1">
                    <span className="font-[family-name:var(--font-heading)] text-4xl font-bold text-foreground">
                      $29
                    </span>
                    <span className="text-sm text-muted-foreground">/ month</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    For startups ready to scale their connections
                  </p>
                </div>
                <ul className="mb-8 flex flex-col gap-3">
                  {[
                    "Everything in Freemium",
                    "Priority listing placement",
                    "Profile insights & analytics",
                    "Customer behavior data",
                    "Featured placement",
                    "Advanced team routing",
                    "Priority support",
                  ].map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                      <Check className="h-4 w-4 shrink-0 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href="/dashboard/register">
                  <Button className="w-full">Upgrade to Pro</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary py-20 lg:py-24">
          <div className="mx-auto max-w-3xl px-4 text-center lg:px-8">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-primary-foreground md:text-4xl">
              Ready to Grow Your Business?
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/80">
              Join hundreds of Cambodian startups already building valuable
              connections on our platform.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/dashboard/register">
                <Button
                  size="lg"
                  variant="secondary"
                  className="gap-2"
                >
                  Register as Startup
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/customer/register">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  Register as Customer
                </Button>
              </Link>
              <Link href="/startups">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  Explore Startups
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
