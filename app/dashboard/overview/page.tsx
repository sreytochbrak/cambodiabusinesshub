"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Bell,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  DollarSign,
  Edit3,
  Eye,
  Globe,
  Handshake,
  LayoutDashboard,
  LogOut,
  Mail,
  MapPin,
  MessageSquare,
  Save,
  Settings,
  ShoppingCart,
  Star,
  TrendingUp,
  User,
  Users,
  XCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useAuth } from "@/lib/auth-context"

// --- Mock Data ---

const requests = [
  {
    id: 1,
    from: "SiemReap Ventures",
    company: "SiemReap Ventures Co.",
    email: "info@siemreapventures.com",
    purpose: "Invest",
    date: "Feb 15, 2026",
    status: "New" as const,
    message:
      "We are interested in participating in your Series A round. Our fund focuses on Cambodian tech startups with $500K-$2M tickets. Would love to schedule a call with your founder.",
    budget: "$1M - $2M",
    role: "Managing Partner",
  },
  {
    id: 2,
    from: "EduTech Partners",
    company: "EduTech Partners Ltd.",
    email: "partnerships@edutechpartners.com",
    purpose: "Collaborate",
    date: "Feb 13, 2026",
    status: "Reviewed" as const,
    message:
      "Would love to discuss a partnership on joint educational technology initiatives. We believe our platforms can complement each other.",
    budget: "",
    role: "Head of Partnerships",
  },
  {
    id: 3,
    from: "Global Retail Co.",
    company: "Global Retail Co. International",
    email: "procurement@globalretail.com",
    purpose: "Become Customer",
    date: "Feb 10, 2026",
    status: "Responded" as const,
    message:
      "We need your cloud migration services for our 12 regional offices across Southeast Asia. Looking for a phased approach starting Q2 2026.",
    budget: "$50K - $100K",
    role: "IT Director",
  },
  {
    id: 4,
    from: "Mekong Capital",
    company: "Mekong Capital Group",
    email: "deals@mekongcapital.com",
    purpose: "Invest",
    date: "Feb 8, 2026",
    status: "New" as const,
    message:
      "Reviewing your growth metrics, we would like to explore a potential investment. Our fund specializes in seed to Series A companies in the Mekong region.",
    budget: "$500K - $1M",
    role: "Investment Analyst",
  },
  {
    id: 5,
    from: "PhnomPenh Logistics",
    company: "PhnomPenh Logistics Corp.",
    email: "tech@pplc.com",
    purpose: "Become Customer",
    date: "Feb 5, 2026",
    status: "Reviewed" as const,
    message:
      "We are looking for a custom software solution to manage our fleet tracking and delivery scheduling. Could you provide a proposal?",
    budget: "$20K - $40K",
    role: "Operations Manager",
  },
]

const weeklyViews = [
  { day: "Mon", views: 45 },
  { day: "Tue", views: 62 },
  { day: "Wed", views: 38 },
  { day: "Thu", views: 89 },
  { day: "Fri", views: 72 },
  { day: "Sat", views: 31 },
  { day: "Sun", views: 25 },
]

const purposeBreakdown = [
  { label: "Collaborate", count: 12, color: "bg-primary" },
  { label: "Invest", count: 8, color: "bg-secondary" },
  { label: "Customer", count: 4, color: "bg-chart-5" },
]

const navItems = [
  { icon: LayoutDashboard, label: "Overview" },
  { icon: MessageSquare, label: "Requests", count: 2 },
  { icon: Eye, label: "Profile" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Settings, label: "Settings" },
]

// --- Sub-Pages ---

function OverviewPanel() {
  return (
    <>
      <div className="mb-8">
        <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground">
          Welcome back, KhmerTech Solutions
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Here{"'"}s what{"'"}s happening with your startup profile
        </p>
      </div>

      {/* Stats */}
      <div className="mb-8 grid gap-4 md:grid-cols-4">
        {[
          { label: "Profile Views", value: "1,247", icon: Eye, change: "+12% this month" },
          { label: "Connection Requests", value: "24", icon: Users, change: "+5 this week" },
          { label: "This Month", value: "8", icon: Calendar, change: "+3 vs last month" },
          { label: "Response Rate", value: "92%", icon: MessageSquare, change: "+2% improvement" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{stat.label}</span>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="mt-2">
              <span className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground">
                {stat.value}
              </span>
              <p className="mt-0.5 text-xs text-secondary">{stat.change}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Profile & Plan Status */}
      <div className="mb-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-[family-name:var(--font-heading)] text-base font-semibold text-foreground">
              Profile Status
            </h3>
            <Badge variant="secondary" className="gap-1 bg-secondary/10 text-secondary">
              <BadgeCheck className="h-3 w-3" />
              Verified
            </Badge>
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Profile completion</span>
              <span className="font-medium text-foreground">85%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div className="h-full w-[85%] rounded-full bg-primary" />
            </div>
            <p className="text-xs text-muted-foreground">
              Add more services to complete your profile
            </p>
          </div>
          <Link href="/startups/khmer-tech">
            <Button variant="outline" size="sm" className="mt-4 gap-1">
              View Public Profile
              <ChevronRight className="h-3 w-3" />
            </Button>
          </Link>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-[family-name:var(--font-heading)] text-base font-semibold text-foreground">
              Subscription Plan
            </h3>
            <Badge className="gap-1">
              <Star className="h-3 w-3" />
              Pro
            </Badge>
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Current plan</span>
              <span className="font-medium text-foreground">Pro - $29/mo</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Next billing</span>
              <span className="font-medium text-foreground">Mar 1, 2026</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Features</span>
              <span className="font-medium text-foreground">Priority + Analytics</span>
            </div>
          </div>
          <Button variant="outline" size="sm" className="mt-4">
            Manage Subscription
          </Button>
        </div>
      </div>

      {/* Recent Requests (summary) */}
      <div className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h3 className="font-[family-name:var(--font-heading)] text-base font-semibold text-foreground">
            Recent Requests
          </h3>
          <Badge variant="outline" className="text-xs">
            {requests.filter((r) => r.status === "New").length} new
          </Badge>
        </div>
        <div className="divide-y divide-border">
          {requests.slice(0, 3).map((req) => (
            <div key={req.id} className="flex items-center justify-between px-5 py-4">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                  {req.purpose === "Invest" ? (
                    <DollarSign className="h-5 w-5 text-secondary" />
                  ) : req.purpose === "Collaborate" ? (
                    <Handshake className="h-5 w-5 text-primary" />
                  ) : (
                    <ShoppingCart className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-foreground">{req.from}</span>
                    <Badge
                      variant={req.status === "New" ? "default" : "outline"}
                      className="text-[10px]"
                    >
                      {req.status}
                    </Badge>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {req.purpose} &middot; {req.date}
                  </p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

function RequestsPanel() {
  const [filter, setFilter] = useState<string>("all")
  const [selectedRequest, setSelectedRequest] = useState<(typeof requests)[0] | null>(null)

  const filtered =
    filter === "all"
      ? requests
      : requests.filter((r) => r.status.toLowerCase() === filter)

  return (
    <>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground">
            Connection Requests
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage incoming business requests from potential partners and investors
          </p>
        </div>
        <div className="flex items-center gap-2">
          {["all", "new", "reviewed", "responded"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                filter === f
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {f}
              {f === "new" && (
                <span className="ml-1">
                  ({requests.filter((r) => r.status === "New").length})
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div className="divide-y divide-border">
          {filtered.map((req) => (
            <button
              key={req.id}
              onClick={() => setSelectedRequest(req)}
              className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-muted/50"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                    req.purpose === "Invest"
                      ? "bg-secondary/10"
                      : req.purpose === "Collaborate"
                        ? "bg-primary/10"
                        : "bg-muted"
                  }`}
                >
                  {req.purpose === "Invest" ? (
                    <DollarSign className="h-5 w-5 text-secondary" />
                  ) : req.purpose === "Collaborate" ? (
                    <Handshake className="h-5 w-5 text-primary" />
                  ) : (
                    <ShoppingCart className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-foreground">{req.from}</span>
                    <Badge
                      variant={req.status === "New" ? "default" : "outline"}
                      className="text-[10px]"
                    >
                      {req.status}
                    </Badge>
                  </div>
                  <p className="mt-0.5 line-clamp-1 max-w-md text-xs text-muted-foreground">
                    {req.message}
                  </p>
                  <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {req.date}
                    </span>
                    <span>{req.purpose}</span>
                  </div>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="flex flex-col items-center py-12 text-center">
              <MessageSquare className="mb-3 h-8 w-8 text-muted-foreground/40" />
              <p className="text-sm text-muted-foreground">No requests found in this category</p>
            </div>
          )}
        </div>
      </div>

      {/* Request Detail Modal */}
      <Dialog open={!!selectedRequest} onOpenChange={() => setSelectedRequest(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
          {selectedRequest && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2">
                  <DialogTitle className="font-[family-name:var(--font-heading)] text-xl">
                    {selectedRequest.from}
                  </DialogTitle>
                  <Badge
                    variant={selectedRequest.status === "New" ? "default" : "outline"}
                    className="text-[10px]"
                  >
                    {selectedRequest.status}
                  </Badge>
                </div>
                <DialogDescription>{selectedRequest.company}</DialogDescription>
              </DialogHeader>

              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-border p-3">
                    <p className="text-xs text-muted-foreground">Purpose</p>
                    <p className="mt-0.5 text-sm font-semibold text-foreground">
                      {selectedRequest.purpose}
                    </p>
                  </div>
                  <div className="rounded-lg border border-border p-3">
                    <p className="text-xs text-muted-foreground">Date</p>
                    <p className="mt-0.5 text-sm font-semibold text-foreground">
                      {selectedRequest.date}
                    </p>
                  </div>
                  <div className="rounded-lg border border-border p-3">
                    <p className="text-xs text-muted-foreground">Role</p>
                    <p className="mt-0.5 text-sm font-semibold text-foreground">
                      {selectedRequest.role}
                    </p>
                  </div>
                  <div className="rounded-lg border border-border p-3">
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-primary">
                      {selectedRequest.email}
                    </p>
                  </div>
                </div>

                {selectedRequest.budget && (
                  <div className="rounded-lg border border-secondary/20 bg-secondary/5 p-3">
                    <p className="text-xs text-muted-foreground">Budget / Investment Range</p>
                    <p className="mt-0.5 text-sm font-semibold text-foreground">
                      {selectedRequest.budget}
                    </p>
                  </div>
                )}

                <div>
                  <p className="mb-1.5 text-xs font-medium text-muted-foreground">Message</p>
                  <p className="rounded-lg border border-border bg-muted/50 p-3 text-sm leading-relaxed text-foreground">
                    {selectedRequest.message}
                  </p>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1 gap-2">
                    <Mail className="h-4 w-4" />
                    Reply
                  </Button>
                  <Button variant="outline" className="gap-2">
                    <CheckCircle2 className="h-4 w-4" />
                    Mark Reviewed
                  </Button>
                  <Button variant="outline" size="icon" className="text-destructive hover:bg-destructive/10">
                    <XCircle className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}

function ProfilePanel() {
  const [editing, setEditing] = useState(false)

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground">
            Company Profile
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage how your startup appears on the platform
          </p>
        </div>
        <Button
          variant={editing ? "default" : "outline"}
          className="gap-2"
          onClick={() => setEditing(!editing)}
        >
          {editing ? (
            <>
              <Save className="h-4 w-4" />
              Save Changes
            </>
          ) : (
            <>
              <Edit3 className="h-4 w-4" />
              Edit Profile
            </>
          )}
        </Button>
      </div>

      <div className="flex flex-col gap-6">
        {/* Company Info */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-4 font-[family-name:var(--font-heading)] text-base font-semibold text-foreground">
            Company Information
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label className="text-sm text-muted-foreground">Business Name</Label>
              {editing ? (
                <Input defaultValue="KhmerTech Solutions" />
              ) : (
                <p className="text-sm font-medium text-foreground">KhmerTech Solutions</p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-sm text-muted-foreground">Tagline</Label>
              {editing ? (
                <Input defaultValue="Building Cambodia's digital future" />
              ) : (
                <p className="text-sm font-medium text-foreground">
                  Building Cambodia{"'"}s digital future
                </p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-sm text-muted-foreground">Industry</Label>
              {editing ? (
                <Select defaultValue="Technology">
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["Technology", "Finance", "Healthcare", "Education", "Agriculture"].map(
                      (i) => (
                        <SelectItem key={i} value={i}>
                          {i}
                        </SelectItem>
                      )
                    )}
                  </SelectContent>
                </Select>
              ) : (
                <p className="text-sm font-medium text-foreground">Technology</p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-sm text-muted-foreground">Funding Stage</Label>
              {editing ? (
                <Select defaultValue="Series A">
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["Pre-Seed", "Seed", "Series A", "Series B", "Growth"].map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <p className="text-sm font-medium text-foreground">Series A</p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-sm text-muted-foreground">Location</Label>
              {editing ? (
                <Input defaultValue="Phnom Penh" />
              ) : (
                <p className="flex items-center gap-1 text-sm font-medium text-foreground">
                  <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                  Phnom Penh
                </p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-sm text-muted-foreground">Website</Label>
              {editing ? (
                <Input defaultValue="khmertech.com" />
              ) : (
                <p className="flex items-center gap-1 text-sm font-medium text-primary">
                  <Globe className="h-3.5 w-3.5" />
                  khmertech.com
                </p>
              )}
            </div>
          </div>
          <div className="mt-4 flex flex-col gap-1.5">
            <Label className="text-sm text-muted-foreground">Description</Label>
            {editing ? (
              <Textarea
                defaultValue="KhmerTech Solutions is a leading software development company based in Phnom Penh, specializing in enterprise solutions, mobile applications, and cloud infrastructure for Cambodian businesses transitioning to digital platforms."
                rows={3}
              />
            ) : (
              <p className="text-sm leading-relaxed text-foreground">
                KhmerTech Solutions is a leading software development company based in Phnom Penh,
                specializing in enterprise solutions, mobile applications, and cloud infrastructure
                for Cambodian businesses transitioning to digital platforms.
              </p>
            )}
          </div>
        </div>

        {/* Team Contacts */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-4 font-[family-name:var(--font-heading)] text-base font-semibold text-foreground">
            Team Contacts
          </h3>
          <div className="flex flex-col gap-4">
            {[
              {
                name: "Sok Dara",
                role: "Founder & CEO",
                email: "dara@khmertech.com",
                receives: "Investment inquiries",
              },
              {
                name: "Chea Maly",
                role: "Marketing Lead",
                email: "maly@khmertech.com",
                receives: "Collaboration requests",
              },
              {
                name: "Heng Vibol",
                role: "Sales Director",
                email: "vibol@khmertech.com",
                receives: "Customer inquiries",
              },
            ].map((member) => (
              <div
                key={member.name}
                className="flex items-center justify-between rounded-lg border border-border p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{member.name}</p>
                    <p className="text-xs text-muted-foreground">{member.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">{member.email}</p>
                  <p className="text-xs text-primary">Receives: {member.receives}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-4 font-[family-name:var(--font-heading)] text-base font-semibold text-foreground">
            Services
          </h3>
          <div className="flex flex-wrap gap-2">
            {[
              "Custom Software Development",
              "Cloud Migration",
              "Mobile App Development",
              "IT Consulting",
            ].map((service) => (
              <Badge key={service} variant="outline" className="px-3 py-1.5 text-sm">
                {service}
              </Badge>
            ))}
            {editing && (
              <Button variant="outline" size="sm" className="h-8 text-xs">
                + Add Service
              </Button>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

function AnalyticsPanel() {
  const maxView = Math.max(...weeklyViews.map((d) => d.views))
  const totalRequests = purposeBreakdown.reduce((acc, p) => acc + p.count, 0)

  return (
    <>
      <div className="mb-6">
        <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground">
          Analytics
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Track your profile performance and engagement
        </p>
      </div>

      {/* Key Metrics */}
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        {[
          {
            label: "Total Views (30d)",
            value: "1,247",
            icon: Eye,
            trend: "+12%",
            trendLabel: "vs last month",
          },
          {
            label: "Total Requests (30d)",
            value: "24",
            icon: Users,
            trend: "+33%",
            trendLabel: "vs last month",
          },
          {
            label: "Conversion Rate",
            value: "1.9%",
            icon: TrendingUp,
            trend: "+0.3%",
            trendLabel: "vs last month",
          },
        ].map((metric) => (
          <div key={metric.label} className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{metric.label}</span>
              <metric.icon className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground">
              {metric.value}
            </p>
            <div className="mt-1 flex items-center gap-1 text-xs">
              <ArrowUpRight className="h-3 w-3 text-secondary" />
              <span className="font-medium text-secondary">{metric.trend}</span>
              <span className="text-muted-foreground">{metric.trendLabel}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Weekly Views Chart */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-6 font-[family-name:var(--font-heading)] text-base font-semibold text-foreground">
            Profile Views (This Week)
          </h3>
          <div className="flex items-end justify-between gap-2" style={{ height: 160 }}>
            {weeklyViews.map((d) => (
              <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs font-medium text-foreground">{d.views}</span>
                <div
                  className="w-full rounded-t-md bg-primary/80 transition-all hover:bg-primary"
                  style={{ height: `${(d.views / maxView) * 120}px` }}
                />
                <span className="text-xs text-muted-foreground">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Request Breakdown */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-6 font-[family-name:var(--font-heading)] text-base font-semibold text-foreground">
            Requests by Purpose
          </h3>
          <div className="flex flex-col gap-4">
            {purposeBreakdown.map((p) => (
              <div key={p.label}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="text-foreground">{p.label}</span>
                  <span className="font-medium text-foreground">{p.count}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full ${p.color}`}
                    style={{ width: `${(p.count / totalRequests) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-lg border border-border bg-muted/50 p-3 text-center">
            <p className="text-xs text-muted-foreground">
              Total requests this month:{" "}
              <span className="font-semibold text-foreground">{totalRequests}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Top Sources */}
      <div className="mt-6 rounded-xl border border-border bg-card p-6">
        <h3 className="mb-4 font-[family-name:var(--font-heading)] text-base font-semibold text-foreground">
          Top Traffic Sources
        </h3>
        <div className="flex flex-col gap-3">
          {[
            { source: "Direct Search", visits: 432, pct: 35 },
            { source: "Category Browse", visits: 298, pct: 24 },
            { source: "External Link", visits: 247, pct: 20 },
            { source: "Featured Placement", visits: 168, pct: 13 },
            { source: "Social Media", visits: 102, pct: 8 },
          ].map((s) => (
            <div key={s.source} className="flex items-center gap-4">
              <span className="w-40 text-sm text-foreground">{s.source}</span>
              <div className="flex-1">
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary/60"
                    style={{ width: `${s.pct}%` }}
                  />
                </div>
              </div>
              <span className="w-16 text-right text-xs text-muted-foreground">
                {s.visits} visits
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

function SettingsPanel() {
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <>
      <div className="mb-6">
        <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground">
          Settings
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your account and notification preferences
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {/* Account */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-4 font-[family-name:var(--font-heading)] text-base font-semibold text-foreground">
            Account Information
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label>Account Email</Label>
              <Input defaultValue="admin@khmertech.com" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Phone</Label>
              <Input defaultValue="+855 23 456 789" />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-4 font-[family-name:var(--font-heading)] text-base font-semibold text-foreground">
            Notification Preferences
          </h3>
          <div className="flex flex-col gap-4">
            {[
              {
                label: "New connection requests",
                desc: "Get notified when someone sends a business request",
                defaultOn: true,
              },
              {
                label: "Weekly analytics summary",
                desc: "Receive a weekly digest of your profile performance",
                defaultOn: true,
              },
              {
                label: "Platform updates",
                desc: "News about new features and improvements",
                defaultOn: false,
              },
              {
                label: "Marketing emails",
                desc: "Tips and best practices for growing your profile",
                defaultOn: false,
              },
            ].map((pref) => (
              <div key={pref.label} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">{pref.label}</p>
                  <p className="text-xs text-muted-foreground">{pref.desc}</p>
                </div>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input
                    type="checkbox"
                    defaultChecked={pref.defaultOn}
                    className="peer sr-only"
                  />
                  <div className="h-6 w-11 rounded-full bg-muted after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-card after:shadow after:transition-all after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full peer-focus-visible:ring-2 peer-focus-visible:ring-ring" />
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Password */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-4 font-[family-name:var(--font-heading)] text-base font-semibold text-foreground">
            Change Password
          </h3>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label>Current Password</Label>
              <Input type="password" placeholder="Enter current password" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label>New Password</Label>
                <Input type="password" placeholder="Enter new password" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Confirm Password</Label>
                <Input type="password" placeholder="Confirm new password" />
              </div>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="rounded-xl border border-destructive/30 bg-card p-6">
          <h3 className="mb-2 font-[family-name:var(--font-heading)] text-base font-semibold text-destructive">
            Danger Zone
          </h3>
          <p className="mb-4 text-sm text-muted-foreground">
            Permanently delete your account and all associated data. This action cannot be undone.
          </p>
          <Button variant="outline" className="border-destructive/30 text-destructive hover:bg-destructive/10">
            Delete Account
          </Button>
        </div>

        {/* Save */}
        <div className="flex items-center justify-end gap-3">
          {saved && (
            <span className="flex items-center gap-1 text-sm text-secondary">
              <CheckCircle2 className="h-4 w-4" />
              Settings saved
            </span>
          )}
          <Button onClick={handleSave} className="gap-2">
            <Save className="h-4 w-4" />
            Save Settings
          </Button>
        </div>
      </div>
    </>
  )
}

// --- Main Dashboard ---

export default function DashboardOverview() {
  const [activeNav, setActiveNav] = useState("Overview")
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/dashboard")
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-border bg-card lg:flex lg:flex-col">
        <div className="flex h-16 items-center gap-2 border-b border-border px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Building2 className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-[family-name:var(--font-heading)] text-sm font-bold text-foreground">
              CBH Dashboard
            </span>
          </Link>
        </div>

        <nav className="flex flex-1 flex-col gap-1 p-4">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveNav(item.label)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                activeNav === item.label
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
              {item.count && (
                <Badge className="ml-auto h-5 min-w-5 rounded-full px-1.5 text-[10px]">
                  {item.count}
                </Badge>
              )}
            </button>
          ))}
        </nav>

        <div className="border-t border-border p-4">
          <div className="mb-3 flex items-center gap-3 px-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
              KT
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">KhmerTech</p>
              <p className="text-xs text-muted-foreground">Pro Plan</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Top Bar */}
        <header className="flex h-16 items-center justify-between border-b border-border bg-card px-6">
          <div className="flex items-center gap-3 lg:hidden">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Building2 className="h-4 w-4 text-primary-foreground" />
              </div>
            </Link>
          </div>

          {/* Mobile Nav */}
          <div className="flex gap-1 lg:hidden">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => setActiveNav(item.label)}
                className={`relative rounded-lg p-2 ${
                  activeNav === item.label
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground"
                }`}
                aria-label={item.label}
              >
                <item.icon className="h-4 w-4" />
                {item.count && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-primary text-[8px] font-bold text-primary-foreground">
                    {item.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          <h1 className="hidden font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground lg:block">
            {activeNav}
          </h1>

          <div className="flex items-center gap-3">
            <button
              className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                2
              </span>
            </button>
            <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary lg:flex">
              KT
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          {activeNav === "Overview" && <OverviewPanel />}
          {activeNav === "Requests" && <RequestsPanel />}
          {activeNav === "Profile" && <ProfilePanel />}
          {activeNav === "Analytics" && <AnalyticsPanel />}
          {activeNav === "Settings" && <SettingsPanel />}
        </div>
      </div>
    </div>
  )
}
