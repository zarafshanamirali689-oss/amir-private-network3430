"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

/* ════════════════════════════════════════════════════════════════
   DESIGN SYSTEM PAGE — Visual Identity Showcase
   
   This page demonstrates the complete design system.
   ════════════════════════════════════════════════════════════════ */

export default function DesignSystemPage() {
  return (
    <main className="min-h-screen bg-surface-50">
      <div className="max-w-6xl mx-auto px-6 py-16 space-y-20">
        {/* ── Hero ───────────────────────────────────────────── */}
        <section className="text-center space-y-6">
          <Badge variant="info" dot>
            Visual Identity System
          </Badge>
          <h1 className="text-display-md text-surface-950">
            Design System
          </h1>
          <p className="text-body-xl text-surface-800 max-w-2xl mx-auto">
            A premium design system crafted for elegance, precision, and effortless user experience.
          </p>
        </section>

        {/* ── Color Palette ──────────────────────────────────── */}
        <section className="space-y-6">
          <div>
            <h2 className="text-h2">Color Palette</h2>
            <p className="text-body-md text-surface-800 mt-1">
              Semantic colors designed for dark interfaces
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <Card padding="sm">
              <div className="space-y-3">
                <div className="w-full h-12 rounded-lg bg-brand-600" />
                <div>
                  <p className="text-label-md text-surface-950">Brand</p>
                  <p className="text-caption-sm text-surface-800">Primary actions</p>
                </div>
              </div>
            </Card>
            <Card padding="sm">
              <div className="space-y-3">
                <div className="w-full h-12 rounded-lg bg-success-500" />
                <div>
                  <p className="text-label-md text-surface-950">Success</p>
                  <p className="text-caption-sm text-surface-800">Positive states</p>
                </div>
              </div>
            </Card>
            <Card padding="sm">
              <div className="space-y-3">
                <div className="w-full h-12 rounded-lg bg-warning-500" />
                <div>
                  <p className="text-label-md text-surface-950">Warning</p>
                  <p className="text-caption-sm text-surface-800">Caution states</p>
                </div>
              </div>
            </Card>
            <Card padding="sm">
              <div className="space-y-3">
                <div className="w-full h-12 rounded-lg bg-danger-500" />
                <div>
                  <p className="text-label-md text-surface-950">Danger</p>
                  <p className="text-caption-sm text-surface-800">Destructive actions</p>
                </div>
              </div>
            </Card>
            <Card padding="sm">
              <div className="space-y-3">
                <div className="w-full h-12 rounded-lg bg-info-500" />
                <div>
                  <p className="text-label-md text-surface-950">Info</p>
                  <p className="text-caption-sm text-surface-800">Informational</p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* ── Buttons ────────────────────────────────────────── */}
        <section className="space-y-6">
          <div>
            <h2 className="text-h2">Buttons</h2>
            <p className="text-body-md text-surface-800 mt-1">
              Complete button system with all states
            </p>
          </div>

          <Card>
            <div className="space-y-6">
              <div>
                <p className="text-caption-sm text-surface-600 mb-3">Variants</p>
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="danger">Danger</Button>
                </div>
              </div>
              <div className="divider" />
              <div>
                <p className="text-caption-sm text-surface-600 mb-3">Sizes</p>
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="xs">Extra Small</Button>
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                  <Button size="xl">Extra Large</Button>
                </div>
              </div>
              <div className="divider" />
              <div>
                <p className="text-caption-sm text-surface-600 mb-3">States</p>
                <div className="flex flex-wrap items-center gap-3">
                  <Button>Default</Button>
                  <Button disabled>Disabled</Button>
                  <Button loading>Loading</Button>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* ── Inputs ─────────────────────────────────────────── */}
        <section className="space-y-6">
          <div>
            <h2 className="text-h2">Inputs</h2>
            <p className="text-body-md text-surface-800 mt-1">
              Premium form elements
            </p>
          </div>

          <Card>
            <div className="space-y-6 max-w-md">
              <Input label="Default Input" placeholder="Enter text..." />
              <Input label="With Helper" placeholder="Enter email..." helperText="We'll never share your email." />
              <Input label="Error State" placeholder="Enter value..." error="This field is required" />
              <Input label="Disabled" placeholder="Cannot edit" disabled />
            </div>
          </Card>
        </section>

        {/* ── Badges ─────────────────────────────────────────── */}
        <section className="space-y-6">
          <div>
            <h2 className="text-h2">Badges</h2>
            <p className="text-body-md text-surface-800 mt-1">
              Status and category indicators
            </p>
          </div>

          <Card>
            <div className="space-y-4">
              <div>
                <p className="text-caption-sm text-surface-600 mb-3">Variants</p>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="success">Success</Badge>
                  <Badge variant="warning">Warning</Badge>
                  <Badge variant="danger">Danger</Badge>
                  <Badge variant="info">Info</Badge>
                  <Badge variant="neutral">Neutral</Badge>
                </div>
              </div>
              <div>
                <p className="text-caption-sm text-surface-600 mb-3">With Dot</p>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="success" dot>Online</Badge>
                  <Badge variant="warning" dot>Pending</Badge>
                  <Badge variant="danger" dot>Offline</Badge>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* ── Footer ─────────────────────────────────────────── */}
        <footer className="text-center py-8">
          <p className="text-caption-md text-surface-600">
            APNOS Design System — Phase 2A Complete
          </p>
        </footer>
      </div>
    </main>
  );
}
