"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CheckCircle2, Send } from "lucide-react"

interface ConnectionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  purpose: "Collaborate" | "Invest" | "Become Customer"
  startupName: string
}

export function ConnectionModal({
  open,
  onOpenChange,
  purpose,
  startupName,
}: ConnectionModalProps) {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleClose = () => {
    setSubmitted(false)
    onOpenChange(false)
  }

  if (submitted) {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center py-6 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10">
              <CheckCircle2 className="h-8 w-8 text-secondary" />
            </div>
            <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground">
              Request Sent Successfully
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Your {purpose.toLowerCase()} request has been sent to {startupName}.
              They will review and respond to your inquiry shortly.
            </p>
            <Button className="mt-6" onClick={handleClose}>
              Done
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-[family-name:var(--font-heading)] text-xl">
            {purpose === "Collaborate" && "Collaboration Request"}
            {purpose === "Invest" && "Investment Inquiry"}
            {purpose === "Become Customer" && "Customer Request"}
          </DialogTitle>
          <DialogDescription>
            Send a structured business request to {startupName}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="fullName" className="text-sm">
                Full Name
              </Label>
              <Input id="fullName" placeholder="Your full name" required />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="companyName" className="text-sm">
                Company Name
              </Label>
              <Input id="companyName" placeholder="Your company" required />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="role" className="text-sm">
                Your Role
              </Label>
              <Input id="role" placeholder="e.g., CEO, Investor" required />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email" className="text-sm">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@company.com"
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="phone" className="text-sm">
                Phone
              </Label>
              <Input id="phone" type="tel" placeholder="+855 XX XXX XXXX" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="purpose" className="text-sm">
                Purpose
              </Label>
              <Select defaultValue={purpose}>
                <SelectTrigger id="purpose" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Collaborate">Collaborate</SelectItem>
                  <SelectItem value="Invest">Invest</SelectItem>
                  <SelectItem value="Become Customer">Become Customer</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {(purpose === "Invest" || purpose === "Become Customer") && (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="budget" className="text-sm">
                Budget / Proposal Details
              </Label>
              <Input
                id="budget"
                placeholder={
                  purpose === "Invest"
                    ? "Investment amount range"
                    : "Expected budget or order details"
                }
              />
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="message" className="text-sm">
              Message
            </Label>
            <Textarea
              id="message"
              placeholder="Tell them about your interest and how you'd like to work together..."
              rows={4}
              required
            />
          </div>

          <Button type="submit" className="gap-2">
            <Send className="h-4 w-4" />
            Send Business Request
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
