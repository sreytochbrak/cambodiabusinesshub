"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { BadgeCheck, Filter, MapPin, Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { startups, industries, fundingStages } from "@/lib/data"

export default function StartupsPage() {
  const searchParams = useSearchParams()
  const initialIndustry = searchParams.get("industry")

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>(
    initialIndustry ? [initialIndustry] : []
  )
  const [selectedFunding, setSelectedFunding] = useState<string[]>([])
  const [verifiedOnly, setVerifiedOnly] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  const filteredStartups = useMemo(() => {
    return startups.filter((startup) => {
      const matchesSearch =
        !searchQuery ||
        startup.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        startup.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        startup.services.some((s) =>
          s.toLowerCase().includes(searchQuery.toLowerCase())
        ) ||
        startup.industry.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesIndustry =
        selectedIndustries.length === 0 ||
        selectedIndustries.includes(startup.industry)

      const matchesFunding =
        selectedFunding.length === 0 ||
        selectedFunding.includes(startup.fundingStage)

      const matchesVerified = !verifiedOnly || startup.verified

      return matchesSearch && matchesIndustry && matchesFunding && matchesVerified
    })
  }, [searchQuery, selectedIndustries, selectedFunding, verifiedOnly])

  const toggleIndustry = (industry: string) => {
    setSelectedIndustries((prev) =>
      prev.includes(industry)
        ? prev.filter((i) => i !== industry)
        : [...prev, industry]
    )
  }

  const toggleFunding = (stage: string) => {
    setSelectedFunding((prev) =>
      prev.includes(stage)
        ? prev.filter((s) => s !== stage)
        : [...prev, stage]
    )
  }

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedIndustries([])
    setSelectedFunding([])
    setVerifiedOnly(false)
  }

  const activeFiltersCount =
    selectedIndustries.length +
    selectedFunding.length +
    (verifiedOnly ? 1 : 0)

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />

      <main className="flex-1">
        {/* Header */}
        <section className="border-b border-border bg-card py-10 lg:py-14">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground md:text-4xl">
              Explore Startups
            </h1>
            <p className="mt-2 text-muted-foreground">
              Discover and connect with admin-verified Cambodian startups and SMEs
            </p>

            {/* Search Bar */}
            <div className="mt-6 flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by company name, service, or category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-11 pl-10"
                />
              </div>
              <Button
                variant="outline"
                className="gap-2 lg:hidden"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="h-4 w-4" />
                Filters
                {activeFiltersCount > 0 && (
                  <Badge className="ml-1 h-5 w-5 rounded-full p-0 text-[10px]">
                    {activeFiltersCount}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
          <div className="flex gap-8">
            {/* Sidebar Filters */}
            <aside
              className={`${
                showFilters ? "block" : "hidden"
              } fixed inset-0 z-40 bg-card p-6 lg:static lg:block lg:w-64 lg:shrink-0 lg:rounded-xl lg:border lg:border-border lg:bg-card`}
            >
              <div className="flex items-center justify-between lg:hidden">
                <h3 className="font-semibold text-foreground">Filters</h3>
                <button onClick={() => setShowFilters(false)} aria-label="Close filters">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-6 lg:mt-0">
                {activeFiltersCount > 0 && (
                  <button
                    onClick={clearFilters}
                    className="text-xs font-medium text-primary hover:underline"
                  >
                    Clear all filters
                  </button>
                )}

                {/* Industry Filter */}
                <div>
                  <h4 className="mb-3 text-sm font-semibold text-foreground">
                    Industry
                  </h4>
                  <div className="flex flex-col gap-2">
                    {industries.map((industry) => (
                      <Label
                        key={industry}
                        className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground"
                      >
                        <Checkbox
                          checked={selectedIndustries.includes(industry)}
                          onCheckedChange={() => toggleIndustry(industry)}
                        />
                        {industry}
                      </Label>
                    ))}
                  </div>
                </div>

                {/* Funding Stage Filter */}
                <div>
                  <h4 className="mb-3 text-sm font-semibold text-foreground">
                    Funding Stage
                  </h4>
                  <div className="flex flex-col gap-2">
                    {fundingStages.map((stage) => (
                      <Label
                        key={stage}
                        className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground"
                      >
                        <Checkbox
                          checked={selectedFunding.includes(stage)}
                          onCheckedChange={() => toggleFunding(stage)}
                        />
                        {stage}
                      </Label>
                    ))}
                  </div>
                </div>

                {/* Verified Only Filter */}
                <div>
                  <Label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-foreground">
                    <Checkbox
                      checked={verifiedOnly}
                      onCheckedChange={(checked) =>
                        setVerifiedOnly(checked === true)
                      }
                    />
                    Verified Only
                  </Label>
                </div>

                <div className="lg:hidden">
                  <Button
                    className="w-full"
                    onClick={() => setShowFilters(false)}
                  >
                    Apply Filters
                  </Button>
                </div>
              </div>
            </aside>

            {/* Results Grid */}
            <div className="flex-1">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {filteredStartups.length} startup
                  {filteredStartups.length !== 1 ? "s" : ""} found
                </p>
                {activeFiltersCount > 0 && (
                  <div className="hidden items-center gap-2 lg:flex">
                    {selectedIndustries.map((ind) => (
                      <Badge
                        key={ind}
                        variant="outline"
                        className="cursor-pointer gap-1"
                        onClick={() => toggleIndustry(ind)}
                      >
                        {ind}
                        <X className="h-3 w-3" />
                      </Badge>
                    ))}
                    {selectedFunding.map((stage) => (
                      <Badge
                        key={stage}
                        variant="outline"
                        className="cursor-pointer gap-1"
                        onClick={() => toggleFunding(stage)}
                      >
                        {stage}
                        <X className="h-3 w-3" />
                      </Badge>
                    ))}
                    {verifiedOnly && (
                      <Badge
                        variant="outline"
                        className="cursor-pointer gap-1"
                        onClick={() => setVerifiedOnly(false)}
                      >
                        Verified
                        <X className="h-3 w-3" />
                      </Badge>
                    )}
                  </div>
                )}
              </div>

              {filteredStartups.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {filteredStartups.map((startup) => (
                    <Link
                      key={startup.id}
                      href={`/startups/${startup.id}`}
                      className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/20 hover:shadow-md"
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
                      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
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
                      <div className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {startup.location}
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card py-16">
                  <Search className="mb-4 h-10 w-10 text-muted-foreground/40" />
                  <h3 className="text-lg font-semibold text-foreground">
                    No startups found
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Try adjusting your search or filter criteria
                  </p>
                  <Button
                    variant="outline"
                    className="mt-4"
                    onClick={clearFilters}
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
