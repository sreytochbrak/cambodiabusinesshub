"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowUpRight,
  Bell,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Edit3,
  Inbox,
  LayoutDashboard,
  LogOut,
  Mail,
  Save,
  Send,
  Settings,
  User,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useAuth } from "@/lib/auth-context"
import { inboxItems, type InboxItem } from "@/lib/data"

// --- Nav items ---
const navItems = [
  { icon: LayoutDashboard, label: "Overview" },
  { icon: Inbox, label: "Inbox", count: 3 },
  { icon: User, label: "Profile" },
  { icon: Settings, label: "Settings" },
]

// --- Overview Panel ---
function OverviewPanel({ userName }: { userName: string }) {
  const customerItems = inboxItems.filter(
    (item) => item.role === "customer" || item.role === "both"
  )
  const sentCount = customerItems.filter((i) => i.type === "sent").length
  const receivedCount = customerItems.filter((i) => i.type === "received").length
  const newCount = customerItems.filter((i) => i.status === "New").length

  return (
    <>
      <div className="mb-8">
        <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground">
          Welcome back, {userName}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {"Here's"} an overview of your activity
        </p>
      </div>

      {/* Stats */}
      <div className="mb-8 grid gap-4 md:grid-cols-3">
        {[
          {
            label: "Requests Sent",
            value: sentCount.toString(),
            icon: Send,
            change: "Track in Inbox",
          },
          {
            label: "Responses Received",
            value: receivedCount.toString(),
            icon: Mail,
            change: "View in Inbox",
          },
          {
            label: "New Notifications",
            value: newCount.toString(),
            icon: Bell,
            change: "Unread items",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border bg-card p-5"
          >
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

      {/* Recent Activity */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-[family-name:var(--font-heading)] text-base font-semibold text-foreground">
            Recent Activity
          </h3>
          <Link
            href="/inbox"
            className="flex items-center gap-1 text-sm text-primary hover:underline"
          >
            View all
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          {customerItems.slice(0, 4).map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-3 rounded-lg border border-border p-4"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                {item.from.avatar}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {item.subject}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {item.from.name} - {item.from.company}
                    </p>
                  </div>
                  <Badge
                    variant={item.status === "New" ? "default" : "secondary"}
                    className={`shrink-0 text-[10px] ${
                      item.status === "New"
                        ? ""
                        : item.status === "Pending"
                          ? "bg-chart-5/10 text-chart-5"
                          : item.status === "Responded"
                            ? "bg-secondary/10 text-secondary"
                            : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {item.status}
                  </Badge>
                </div>
                <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {item.date}
                  <span className="text-border">|</span>
                  {item.purpose}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Link href="/startups">
          <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 transition-colors hover:bg-muted/50">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Building2 className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground">
                Explore Startups
              </p>
              <p className="text-xs text-muted-foreground">
                Browse and connect with businesses
              </p>
            </div>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </div>
        </Link>
        <Link href="/inbox">
          <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 transition-colors hover:bg-muted/50">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10">
              <Inbox className="h-5 w-5 text-secondary" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground">
                Open Inbox
              </p>
              <p className="text-xs text-muted-foreground">
                Check messages and responses
              </p>
            </div>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </div>
        </Link>
      </div>
    </>
  )
}

// --- Inbox Panel ---
function InboxPanel() {
  const [filter, setFilter] = useState<"all" | "sent" | "received" | "update">("all")
  const [selectedItem, setSelectedItem] = useState<InboxItem | null>(null)

  const customerItems = inboxItems.filter(
    (item) => item.role === "customer" || item.role === "both"
  )
  const filtered =
    filter === "all"
      ? customerItems
      : customerItems.filter((item) => item.type === filter)

  const tabs = [
    { key: "all" as const, label: "All" },
    { key: "sent" as const, label: "Sent" },
    { key: "received" as const, label: "Received" },
    { key: "update" as const, label: "Updates" },
  ]

  return (
    <>
      <div className="mb-6">
        <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground">
          Inbox
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Track your requests, responses, and updates
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="mb-6 flex gap-1 rounded-lg border border-border bg-muted p-1">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition-all ${
              filter === tab.key
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Items */}
      <div className="flex flex-col gap-3">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-10 text-center">
            <Inbox className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">No messages in this category</p>
          </div>
        ) : (
          filtered.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-left transition-colors hover:bg-muted/50"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                {item.type === "update" ? "CB" : item.from.avatar}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {item.subject}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {item.type === "sent"
                        ? `To: ${item.to.name} - ${item.to.company}`
                        : `From: ${item.from.name} - ${item.from.company}`}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <Badge
                      variant={item.status === "New" ? "default" : "secondary"}
                      className={`text-[10px] ${
                        item.status === "New"
                          ? ""
                          : item.status === "Pending"
                            ? "bg-chart-5/10 text-chart-5"
                            : item.status === "Responded"
                              ? "bg-secondary/10 text-secondary"
                              : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {item.status}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground">
                      {item.date}
                    </span>
                  </div>
                </div>
                <p className="mt-1.5 line-clamp-1 text-xs text-muted-foreground">
                  {item.message}
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className="text-[10px]"
                  >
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
                    {item.type === "sent" ? "Sent" : item.type === "received" ? "Received" : "Update"}
                  </Badge>
                </div>
              </div>
            </button>
          ))
        )}
      </div>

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
                    : `From ${selectedItem.from.name} at ${selectedItem.from.company}`}
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <Badge
                    variant={selectedItem.status === "New" ? "default" : "secondary"}
                    className={`${
                      selectedItem.status === "Pending"
                        ? "bg-chart-5/10 text-chart-5"
                        : selectedItem.status === "Responded"
                          ? "bg-secondary/10 text-secondary"
                          : ""
                    }`}
                  >
                    {selectedItem.status}
                  </Badge>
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
                  <Button variant="outline" onClick={() => setSelectedItem(null)}>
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
    </>
  )
}

// --- Profile Panel ---
function ProfilePanel({ user }: { user: { name: string; email: string; company?: string; phone?: string; title?: string; avatar: string } }) {
  const [editing, setEditing] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setEditing(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground">
            Profile
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your customer profile information
          </p>
        </div>
        {!editing && (
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => setEditing(true)}
          >
            <Edit3 className="h-4 w-4" />
            Edit Profile
          </Button>
        )}
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
            {user.avatar}
          </div>
          <div>
            <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
              {user.name}
            </h3>
            <p className="text-sm text-muted-foreground">
              {user.title || "Customer"} {user.company ? `at ${user.company}` : ""}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label>Full Name</Label>
              <Input
                defaultValue={user.name}
                disabled={!editing}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Email</Label>
              <Input
                defaultValue={user.email}
                disabled={!editing}
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label>Company</Label>
              <Input
                defaultValue={user.company || ""}
                disabled={!editing}
                placeholder="Your organization"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Role / Title</Label>
              <Input
                defaultValue={user.title || ""}
                disabled={!editing}
                placeholder="Your role"
              />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label>Phone</Label>
            <Input
              defaultValue={user.phone || ""}
              disabled={!editing}
              placeholder="+855 12 345 678"
            />
          </div>
        </div>

        {editing && (
          <div className="mt-6 flex items-center justify-end gap-3">
            <Button variant="outline" onClick={() => setEditing(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} className="gap-2">
              <Save className="h-4 w-4" />
              Save Changes
            </Button>
          </div>
        )}

        {saved && (
          <div className="mt-4 flex items-center gap-2 text-sm text-secondary">
            <CheckCircle2 className="h-4 w-4" />
            Profile updated successfully
          </div>
        )}
      </div>
    </>
  )
}

// --- Settings Panel ---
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
          Manage your account settings and preferences
        </p>
      </div>

      {/* Notifications */}
      <div className="flex flex-col gap-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-4 font-[family-name:var(--font-heading)] text-base font-semibold text-foreground">
            Notification Preferences
          </h3>
          <div className="flex flex-col gap-4">
            {[
              {
                label: "New responses",
                desc: "Get notified when a startup responds to your request",
                defaultOn: true,
              },
              {
                label: "Platform updates",
                desc: "News and announcements from Cambodian Business Hub",
                defaultOn: true,
              },
              {
                label: "Weekly digest",
                desc: "A summary of new startups and activity",
                defaultOn: false,
              },
            ].map((pref) => (
              <div
                key={pref.label}
                className="flex items-center justify-between"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {pref.label}
                  </p>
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
            Permanently delete your account and all associated data. This action
            cannot be undone.
          </p>
          <Button
            variant="outline"
            className="border-destructive/30 text-destructive hover:bg-destructive/10"
          >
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

// --- Main Customer Dashboard ---
export default function CustomerDashboard() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [activeNav, setActiveNav] = useState("Overview")

  const displayName = user?.name || "Customer"
  const displayAvatar = user?.avatar || "CU"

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
              {displayAvatar}
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">
                {displayName}
              </p>
              <p className="text-xs text-muted-foreground">Customer</p>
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
            <Link
              href="/inbox"
              className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                3
              </span>
            </Link>
            <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary lg:flex">
              {displayAvatar}
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          {activeNav === "Overview" && <OverviewPanel userName={displayName} />}
          {activeNav === "Inbox" && <InboxPanel />}
          {activeNav === "Profile" && (
            <ProfilePanel
              user={{
                name: user?.name || "Customer",
                email: user?.email || "",
                company: user?.company,
                phone: user?.phone,
                title: user?.title,
                avatar: user?.avatar || "CU",
              }}
            />
          )}
          {activeNav === "Settings" && <SettingsPanel />}
        </div>
      </div>
    </div>
  )
}
