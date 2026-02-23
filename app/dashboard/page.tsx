"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Building2, Eye, EyeOff, Loader2, Briefcase, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth, type UserRole } from "@/lib/auth-context"

export default function DashboardLoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [activeTab, setActiveTab] = useState<UserRole>("startup")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const tabConfig = {
    startup: {
      label: "Startup",
      icon: Briefcase,
      subtitle: "Sign in to manage your startup profile",
      registerHref: "/dashboard/register",
      registerText: "Register your startup",
      dashboardHref: "/dashboard/overview",
      demoEmail: "startup@demo.com",
    },
    customer: {
      label: "Customer",
      icon: User,
      subtitle: "Sign in to your customer account",
      registerHref: "/customer/register",
      registerText: "Create a customer account",
      dashboardHref: "/customer/dashboard",
      demoEmail: "customer@demo.com",
    },
  }

  const config = tabConfig[activeTab]

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    setTimeout(() => {
      const success = login(email, password, activeTab)
      setLoading(false)
      if (success) {
        router.push(config.dashboardHref)
      } else {
        setError("Invalid email or password. Please try again.")
      }
    }, 800)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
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
          {/* Role Tabs */}
          <div className="mb-6 flex rounded-lg border border-border bg-muted p-1">
            {(["startup", "customer"] as UserRole[]).map((role) => {
              const Icon = tabConfig[role].icon
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => {
                    setActiveTab(role)
                    setError("")
                  }}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium transition-all ${
                    activeTab === role
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tabConfig[role].label}
                </button>
              )
            })}
          </div>

          <div className="mb-6 text-center">
            <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground">
              Welcome back
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {config.subtitle}
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
              {error}
            </div>
          )}

          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <button
                  type="button"
                  className="text-xs text-primary hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <Button className="mt-2 w-full" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                `Sign In as ${config.label}`
              )}
            </Button>
          </form>

          {/* Demo credentials hint */}
          <div className="mt-4 rounded-lg bg-muted/60 px-4 py-3 text-center">
            <p className="text-xs text-muted-foreground">
              Demo: <span className="font-medium text-foreground">{config.demoEmail}</span> / <span className="font-medium text-foreground">demo123</span>
            </p>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              {"Don't have an account? "}
              <Link
                href={config.registerHref}
                className="font-medium text-primary hover:underline"
              >
                {config.registerText}
              </Link>
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              <Link href="/" className="hover:text-foreground">
                Back to home
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
