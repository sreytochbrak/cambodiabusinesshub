"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import {
  Shield,
  Search,
  LogOut,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  FileText,
  Building2,
  MapPin,
  Globe,
  Phone,
  Mail,
  X,
  ChevronDown,
  BarChart3,
  Users,
  AlertTriangle,
  MessageSquare,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useAuth } from "@/lib/auth-context"
import {
  businessSubmissions as initialSubmissions,
  type BusinessSubmission,
  type VerificationStatus,
} from "@/lib/data"

const STATUS_CONFIG: Record<
  VerificationStatus,
  { label: string; class: string; icon: typeof Clock }
> = {
  Pending: {
    label: "Pending",
    class: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    icon: Clock,
  },
  Approved: {
    label: "Approved",
    class: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    icon: CheckCircle2,
  },
  Rejected: {
    label: "Rejected",
    class: "bg-red-500/10 text-red-600 border-red-500/20",
    icon: XCircle,
  },
}

type FilterStatus = "All" | VerificationStatus

export default function AdminDashboard() {
  const router = useRouter()
  const { user, logout } = useAuth()
  const [submissions, setSubmissions] =
    useState<BusinessSubmission[]>(initialSubmissions)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<FilterStatus>("All")
  const [selectedSubmission, setSelectedSubmission] =
    useState<BusinessSubmission | null>(null)
  const [showDetail, setShowDetail] = useState(false)
  const [showRejectDialog, setShowRejectDialog] = useState(false)
  const [rejectionReason, setRejectionReason] = useState("")
  const [pendingRejectId, setPendingRejectId] = useState<string | null>(null)
  const [showFilterDropdown, setShowFilterDropdown] = useState(false)

  // Guard: redirect if not admin
  if (!user || user.role !== "admin") {
    router.push("/admin")
    return null
  }

  const handleLogout = () => {
    logout()
    router.push("/admin")
  }

  const filtered = useMemo(() => {
    return submissions.filter((s) => {
      const matchesSearch =
        !searchQuery ||
        s.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.ownerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.ownerEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.industry.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus =
        statusFilter === "All" || s.verificationStatus === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [submissions, searchQuery, statusFilter])

  const counts = useMemo(() => {
    const c = { All: 0, Pending: 0, Approved: 0, Rejected: 0 }
    submissions.forEach((s) => {
      c.All++
      c[s.verificationStatus]++
    })
    return c
  }, [submissions])

  const handleApprove = (id: string) => {
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              verificationStatus: "Approved" as VerificationStatus,
              verifiedAt: new Date().toISOString().split("T")[0],
              rejectionReason: undefined,
            }
          : s
      )
    )
    if (selectedSubmission?.id === id) {
      setSelectedSubmission((prev) =>
        prev
          ? {
              ...prev,
              verificationStatus: "Approved",
              verifiedAt: new Date().toISOString().split("T")[0],
              rejectionReason: undefined,
            }
          : null
      )
    }
  }

  const openRejectDialog = (id: string) => {
    setPendingRejectId(id)
    setRejectionReason("")
    setShowRejectDialog(true)
  }

  const confirmReject = () => {
    if (!pendingRejectId) return
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === pendingRejectId
          ? {
              ...s,
              verificationStatus: "Rejected" as VerificationStatus,
              rejectionReason: rejectionReason || "Application does not meet platform requirements.",
              verifiedAt: undefined,
            }
          : s
      )
    )
    if (selectedSubmission?.id === pendingRejectId) {
      setSelectedSubmission((prev) =>
        prev
          ? {
              ...prev,
              verificationStatus: "Rejected",
              rejectionReason: rejectionReason || "Application does not meet platform requirements.",
              verifiedAt: undefined,
            }
          : null
      )
    }
    setShowRejectDialog(false)
    setPendingRejectId(null)
  }

  const openDetail = (sub: BusinessSubmission) => {
    setSelectedSubmission(sub)
    setShowDetail(true)
  }

  const statusFilters: FilterStatus[] = ["All", "Pending", "Approved", "Rejected"]

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-border bg-card lg:flex">
        <div className="flex h-16 items-center gap-2.5 border-b border-border px-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground">
            <Shield className="h-4 w-4 text-background" />
          </div>
          <span className="font-[family-name:var(--font-heading)] text-sm font-bold text-foreground">
            CBH Admin
          </span>
        </div>

        <nav className="flex flex-1 flex-col gap-1 p-3">
          <button className="flex items-center gap-2.5 rounded-lg bg-primary/10 px-3 py-2.5 text-sm font-medium text-primary">
            <Building2 className="h-4 w-4" />
            Submissions
          </button>
          <button className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
            <Users className="h-4 w-4" />
            Users
          </button>
          <button className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
            <BarChart3 className="h-4 w-4" />
            Analytics
          </button>
          <button className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
            <MessageSquare className="h-4 w-4" />
            Reports
          </button>
        </nav>

        <div className="border-t border-border p-3">
          <div className="mb-2 flex items-center gap-2.5 px-3 py-1.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-foreground/10 text-xs font-bold text-foreground">
              {user.avatar}
            </div>
            <div className="flex-1 truncate">
              <p className="truncate text-xs font-medium text-foreground">{user.name}</p>
              <p className="truncate text-[10px] text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:pl-60">
        {/* Mobile Header */}
        <div className="flex h-14 items-center justify-between border-b border-border bg-card px-4 lg:hidden">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-foreground">
              <Shield className="h-3.5 w-3.5 text-background" />
            </div>
            <span className="font-[family-name:var(--font-heading)] text-sm font-bold text-foreground">
              CBH Admin
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>

        <div className="p-4 lg:p-8">
          {/* Header */}
          <div className="mb-6">
            <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground">
              Business Submissions
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Review and manage business verification requests
            </p>
          </div>

          {/* Stat Cards */}
          <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs font-medium text-muted-foreground">Total</p>
              <p className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground">
                {counts.All}
              </p>
            </div>
            <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
              <p className="text-xs font-medium text-amber-600">Pending</p>
              <p className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-bold text-amber-600">
                {counts.Pending}
              </p>
            </div>
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
              <p className="text-xs font-medium text-emerald-600">Approved</p>
              <p className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-bold text-emerald-600">
                {counts.Approved}
              </p>
            </div>
            <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4">
              <p className="text-xs font-medium text-red-600">Rejected</p>
              <p className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-bold text-red-600">
                {counts.Rejected}
              </p>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by business name, owner, or industry..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="relative">
              <button
                onClick={() => setShowFilterDropdown(!showFilterDropdown)}
                className="flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground hover:bg-muted"
              >
                {statusFilter === "All" ? "All Status" : statusFilter}
                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
              </button>
              {showFilterDropdown && (
                <div className="absolute right-0 top-full z-10 mt-1 w-40 rounded-lg border border-border bg-card py-1 shadow-lg">
                  {statusFilters.map((s) => (
                    <button
                      key={s}
                      onClick={() => {
                        setStatusFilter(s)
                        setShowFilterDropdown(false)
                      }}
                      className={`flex w-full items-center justify-between px-3 py-2 text-sm hover:bg-muted ${
                        statusFilter === s
                          ? "font-medium text-primary"
                          : "text-foreground"
                      }`}
                    >
                      {s === "All" ? "All Status" : s}
                      <span className="text-xs text-muted-foreground">
                        {counts[s]}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Table */}
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            {/* Desktop Table */}
            <div className="hidden lg:block">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">
                      Business
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">
                      Owner
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">
                      Category
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">
                      Documents
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">
                      Registered
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">
                      Status
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-muted-foreground">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((sub) => {
                    const statusCfg = STATUS_CONFIG[sub.verificationStatus]
                    const StatusIcon = statusCfg.icon
                    return (
                      <tr
                        key={sub.id}
                        className="border-b border-border last:border-0 hover:bg-muted/30"
                      >
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                              {sub.logo}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-foreground">
                                {sub.businessName}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {sub.location}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <p className="text-sm text-foreground">{sub.ownerName}</p>
                          <p className="text-xs text-muted-foreground">
                            {sub.ownerEmail}
                          </p>
                        </td>
                        <td className="px-4 py-3.5">
                          <Badge variant="outline" className="text-xs">
                            {sub.industry}
                          </Badge>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="text-sm text-muted-foreground">
                            {sub.documents.length} file{sub.documents.length !== 1 ? "s" : ""}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="text-sm text-muted-foreground">
                            {sub.registeredAt}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <Badge
                            variant="outline"
                            className={`gap-1 ${statusCfg.class}`}
                          >
                            <StatusIcon className="h-3 w-3" />
                            {statusCfg.label}
                          </Badge>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => openDetail(sub)}
                              className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                              aria-label="View details"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            {sub.verificationStatus !== "Approved" && (
                              <button
                                onClick={() => handleApprove(sub.id)}
                                className="rounded-md p-1.5 text-emerald-600 hover:bg-emerald-500/10"
                                aria-label="Approve"
                              >
                                <CheckCircle2 className="h-4 w-4" />
                              </button>
                            )}
                            {sub.verificationStatus !== "Rejected" && (
                              <button
                                onClick={() => openRejectDialog(sub.id)}
                                className="rounded-md p-1.5 text-red-600 hover:bg-red-500/10"
                                aria-label="Reject"
                              >
                                <XCircle className="h-4 w-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Card List */}
            <div className="flex flex-col divide-y divide-border lg:hidden">
              {filtered.map((sub) => {
                const statusCfg = STATUS_CONFIG[sub.verificationStatus]
                const StatusIcon = statusCfg.icon
                return (
                  <div key={sub.id} className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                          {sub.logo}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {sub.businessName}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {sub.ownerName} &middot; {sub.industry}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant="outline"
                        className={`shrink-0 gap-1 ${statusCfg.class}`}
                      >
                        <StatusIcon className="h-3 w-3" />
                        {statusCfg.label}
                      </Badge>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-1.5"
                        onClick={() => openDetail(sub)}
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View
                      </Button>
                      {sub.verificationStatus !== "Approved" && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-1.5 border-emerald-500/20 text-emerald-600 hover:bg-emerald-500/10"
                          onClick={() => handleApprove(sub.id)}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Approve
                        </Button>
                      )}
                      {sub.verificationStatus !== "Rejected" && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-1.5 border-red-500/20 text-red-600 hover:bg-red-500/10"
                          onClick={() => openRejectDialog(sub.id)}
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          Reject
                        </Button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            {filtered.length === 0 && (
              <div className="flex flex-col items-center justify-center py-16">
                <Search className="mb-3 h-8 w-8 text-muted-foreground/40" />
                <p className="text-sm font-medium text-foreground">
                  No submissions found
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Try adjusting your search or filter
                </p>
              </div>
            )}
          </div>

          <p className="mt-3 text-xs text-muted-foreground">
            Showing {filtered.length} of {submissions.length} submissions
          </p>
        </div>
      </main>

      {/* Detail Modal */}
      <Dialog open={showDetail} onOpenChange={setShowDetail}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-[family-name:var(--font-heading)]">
              Business Details
            </DialogTitle>
          </DialogHeader>

          {selectedSubmission && (
            <div className="flex flex-col gap-6">
              {/* Header */}
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-[family-name:var(--font-heading)] text-lg font-bold text-primary">
                  {selectedSubmission.logo}
                </div>
                <div className="flex-1">
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
                    {selectedSubmission.businessName}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {selectedSubmission.tagline}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    {(() => {
                      const cfg =
                        STATUS_CONFIG[selectedSubmission.verificationStatus]
                      const Icon = cfg.icon
                      return (
                        <Badge variant="outline" className={`gap-1 ${cfg.class}`}>
                          <Icon className="h-3 w-3" />
                          {cfg.label}
                        </Badge>
                      )
                    })()}
                    <Badge variant="outline" className="text-xs">
                      {selectedSubmission.industry}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {selectedSubmission.fundingStage}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Info Grid */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-2.5 rounded-lg border border-border p-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Owner</p>
                    <p className="text-sm font-medium text-foreground">
                      {selectedSubmission.ownerName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {selectedSubmission.ownerEmail}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-lg border border-border p-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="text-sm font-medium text-foreground">
                      {selectedSubmission.phone}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-lg border border-border p-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="text-sm font-medium text-foreground">
                      {selectedSubmission.location}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-lg border border-border p-3">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Website</p>
                    <p className="text-sm font-medium text-foreground">
                      {selectedSubmission.website}
                    </p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="mb-1.5 text-sm font-semibold text-foreground">
                  Description
                </h4>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {selectedSubmission.description}
                </p>
              </div>

              {/* Documents */}
              <div>
                <h4 className="mb-2 text-sm font-semibold text-foreground">
                  Submitted Documents
                </h4>
                <div className="flex flex-col gap-2">
                  {selectedSubmission.documents.map((doc) => (
                    <div
                      key={doc}
                      className="flex items-center gap-2.5 rounded-lg border border-border px-3 py-2"
                    >
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-foreground">{doc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timestamps */}
              <div className="flex flex-wrap items-center gap-4 rounded-lg bg-muted/50 px-4 py-3 text-xs text-muted-foreground">
                <span>
                  Registered: {selectedSubmission.registeredAt}
                </span>
                {selectedSubmission.verifiedAt && (
                  <span>
                    Verified: {selectedSubmission.verifiedAt}
                  </span>
                )}
              </div>

              {/* Rejection Reason */}
              {selectedSubmission.verificationStatus === "Rejected" &&
                selectedSubmission.rejectionReason && (
                  <div className="flex items-start gap-2.5 rounded-lg border border-red-500/20 bg-red-500/5 px-4 py-3">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                    <div>
                      <p className="text-xs font-semibold text-red-600">
                        Rejection Reason
                      </p>
                      <p className="mt-0.5 text-sm text-red-600/80">
                        {selectedSubmission.rejectionReason}
                      </p>
                    </div>
                  </div>
                )}

              {/* Actions */}
              <div className="flex items-center gap-2 border-t border-border pt-4">
                {selectedSubmission.verificationStatus !== "Approved" && (
                  <Button
                    className="gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700"
                    onClick={() => {
                      handleApprove(selectedSubmission.id)
                    }}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Approve Business
                  </Button>
                )}
                {selectedSubmission.verificationStatus !== "Rejected" && (
                  <Button
                    variant="outline"
                    className="gap-1.5 border-red-500/20 text-red-600 hover:bg-red-500/10"
                    onClick={() => {
                      setShowDetail(false)
                      openRejectDialog(selectedSubmission.id)
                    }}
                  >
                    <XCircle className="h-4 w-4" />
                    Reject
                  </Button>
                )}
                <Button
                  variant="outline"
                  className="ml-auto"
                  onClick={() => setShowDetail(false)}
                >
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Rejection Reason Dialog */}
      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-[family-name:var(--font-heading)]">
              Reject Submission
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            <p className="text-sm text-muted-foreground">
              Please provide a reason for rejection. This will be sent to the
              business owner so they can address the issues and resubmit.
            </p>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="rejectionReason">Reason for Rejection</Label>
              <Textarea
                id="rejectionReason"
                placeholder="e.g., Incomplete documentation, invalid business registration..."
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                rows={4}
              />
            </div>
            <div className="flex items-center justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => setShowRejectDialog(false)}
              >
                Cancel
              </Button>
              <Button
                className="gap-1.5 bg-red-600 text-white hover:bg-red-700"
                onClick={confirmReject}
              >
                <XCircle className="h-4 w-4" />
                Confirm Rejection
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
