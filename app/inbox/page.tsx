"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Building2,
  Calendar,
  Clock,
  Inbox,
  Mail,
  Send,
  Bell,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useAuth } from "@/lib/auth-context"
import { inboxItems, type InboxItem } from "@/lib/data"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

type FilterType = "all" | "sent" | "received" | "update"

const filterConfig: { key: FilterType; label: string; icon: typeof Mail }[] = [
  { key: "all", label: "All Messages", icon: Inbox },
  { key: "sent", label: "Sent Requests", icon: Send },
  { key: "received", label: "Received", icon: Mail },
  { key: "update", label: "Updates", icon: Bell },
]

function StatusBadge({ status }: { status: string }) {
  const classes =
    status === "New"
      ? ""
      : status === "Pending"
        ? "bg-chart-5/10 text-chart-5 border-chart-5/20"
        : status === "Responded"
          ? "bg-secondary/10 text-secondary border-secondary/20"
          : "bg-muted text-muted-foreground"

  return (
    <Badge
      variant={status === "New" ? "default" : "outline"}
      className={`text-[10px] ${classes}`}
    >
      {status}
    </Badge>
  )
}

export default function InboxPage() {
  const { user, isLoggedIn } = useAuth()
  const [filter, setFilter] = useState<FilterType>("all")
  const [selectedItem, setSelectedItem] = useState<InboxItem | null>(null)

  const role = user?.role || "customer"
  const userItems = inboxItems.filter(
    (item) => item.role === role || item.role === "both"
  )

  const filtered =
    filter === "all"
      ? userItems
      : userItems.filter((item) => item.type === filter)

  const counts = {
    all: userItems.length,
    sent: userItems.filter((i) => i.type === "sent").length,
    received: userItems.filter((i) => i.type === "received").length,
    update: userItems.filter((i) => i.type === "update").length,
  }

  if (!isLoggedIn) {
    return (
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex flex-1 items-center justify-center px-4">
          <div className="w-full max-w-md text-center">
            <div className="rounded-xl border border-border bg-card p-10">
              <Inbox className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
              <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground">
                Sign in to view your Inbox
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Log in to access your messages, track sent requests, and receive
                updates from startups.
              </p>
              <Link href="/dashboard">
                <Button className="mt-6">Sign In</Button>
              </Link>
            </div>
          </div>
        </main>
        <SiteFooter />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 bg-background">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <div className="mb-2 flex items-center gap-2">
              <Link
                href={role === "startup" ? "/dashboard/overview" : "/customer/dashboard"}
                className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Link>
            </div>
            <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground">
              Inbox
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage your messages, track requests, and stay updated
            </p>
          </div>

          <div className="flex flex-col gap-6 lg:flex-row">
            {/* Sidebar Filters */}
            <aside className="w-full shrink-0 lg:w-56">
              <nav className="flex flex-row gap-1 lg:flex-col">
                {filterConfig.map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setFilter(f.key)}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      filter === f.key
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <f.icon className="h-4 w-4 shrink-0" />
                    <span className="hidden lg:inline">{f.label}</span>
                    <span className="lg:hidden">{f.label.split(" ")[0]}</span>
                    <span
                      className={`ml-auto flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-bold ${
                        filter === f.key
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {counts[f.key]}
                    </span>
                  </button>
                ))}
              </nav>
            </aside>

            {/* Message List */}
            <div className="flex-1">
              {filtered.length === 0 ? (
                <div className="rounded-xl border border-border bg-card p-12 text-center">
                  <Inbox className="mx-auto mb-3 h-12 w-12 text-muted-foreground" />
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
                    No messages here
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {filter === "sent"
                      ? "You haven't sent any requests yet. Explore startups to get started."
                      : filter === "received"
                        ? "No responses yet. Check back soon!"
                        : "No platform updates at this time."}
                  </p>
                  {filter === "sent" && (
                    <Link href="/startups">
                      <Button className="mt-4">Explore Startups</Button>
                    </Link>
                  )}
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {filtered.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setSelectedItem(item)}
                      className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 text-left transition-colors hover:bg-muted/50"
                    >
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          item.type === "update"
                            ? "bg-secondary/10 text-secondary"
                            : "bg-primary/10 text-primary"
                        }`}
                      >
                        {item.type === "update"
                          ? "CB"
                          : item.type === "sent"
                            ? item.to.avatar
                            : item.from.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-semibold text-foreground">
                              {item.subject}
                            </p>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              {item.type === "sent"
                                ? `To: ${item.to.name} - ${item.to.company}`
                                : item.type === "update"
                                  ? "Cambodian Business Hub"
                                  : `From: ${item.from.name} - ${item.from.company}`}
                            </p>
                          </div>
                          <div className="flex shrink-0 flex-col items-end gap-1.5">
                            <StatusBadge status={item.status} />
                            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {item.date}
                            </span>
                          </div>
                        </div>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                          {item.message}
                        </p>
                        <div className="mt-3 flex items-center gap-2">
                          <Badge variant="outline" className="text-[10px]">
                            {item.purpose}
                          </Badge>
                          <Badge
                            variant="outline"
                            className={`text-[10px] ${
                              item.type === "sent"
                                ? "border-primary/30 text-primary"
                                : item.type === "received"
                                  ? "border-secondary/30 text-secondary"
                                  : "border-muted-foreground/30 text-muted-foreground"
                            }`}
                          >
                            {item.type === "sent"
                              ? "Sent"
                              : item.type === "received"
                                ? "Received"
                                : "Update"}
                          </Badge>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />

      {/* Detail Dialog */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="max-w-lg">
          {selectedItem && (
            <>
              <DialogHeader>
                <DialogTitle className="font-[family-name:var(--font-heading)]">
                  {selectedItem.subject}
                </DialogTitle>
                <DialogDescription>
                  {selectedItem.type === "sent"
                    ? `Sent to ${selectedItem.to.name} at ${selectedItem.to.company}`
                    : selectedItem.type === "update"
                      ? "Platform notification from Cambodian Business Hub"
                      : `From ${selectedItem.from.name} at ${selectedItem.from.company}`}
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={selectedItem.status} />
                  <Badge variant="outline">{selectedItem.purpose}</Badge>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {selectedItem.date}
                  </span>
                </div>
                <div className="rounded-lg border border-border bg-muted/50 p-4">
                  <p className="text-sm leading-relaxed text-foreground">
                    {selectedItem.message}
                  </p>
                </div>
                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setSelectedItem(null)}
                  >
                    Close
                  </Button>
                  {selectedItem.type === "received" && (
                    <Button>Reply</Button>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
