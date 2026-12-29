"use client";

import { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import { FileUploadButton } from "@/components/admin/FileUploadButton";
import { DEFAULT_SITE_SETTINGS } from "@/lib/defaults";
import type { SiteSettings } from "@/types/database";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/admin/settings")
      .then(async (r) => {
        const d = await r.json().catch(() => null);
        if (!r.ok) {
          setFeedback({
            type: "err",
            text: d?.error || "Failed to load site settings.",
          });
          return;
        }
        if (d?.item) setSettings({ ...DEFAULT_SITE_SETTINGS, ...d.item });
      })
      .catch(() =>
        setFeedback({ type: "err", text: "Network error while loading settings." })
      );
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "err", text: data.error || "Failed to save settings" });
        return;
      }
      setFeedback({
        type: "ok",
        text: "Website settings saved! Public logo and details will update immediately.",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">
        Website Settings & Branding
      </h1>

      {feedback && (
        <div
          className={`rounded-xl p-3.5 text-sm font-medium ${
            feedback.type === "ok"
              ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
              : "bg-red-50 text-red-700 ring-1 ring-red-200"
          }`}
        >
          {feedback.text}
        </div>
      )}

      <form
        onSubmit={save}
        className="space-y-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 md:p-8"
      >
        {/* Logos */}
        <div>
          <h2 className="mb-4 text-lg font-bold text-gray-900">
            Logos & Favicon
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {(
              [
                { key: "logo_url", label: "Main Logo" },
                { key: "mobile_logo_url", label: "Alternate / Mobile Logo" },
                { key: "favicon_url", label: "Favicon" },
              ] as const
            ).map(({ key, label }) => (
              <div
                key={key}
                className="space-y-2 rounded-xl border border-gray-200 bg-gray-50 p-4"
              >
                <label className="block text-xs font-semibold text-gray-700">
                  {label}
                </label>
                {settings[key] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={settings[key] || ""}
                    alt={label}
                    className="h-14 w-14 rounded-lg border bg-white object-contain p-1"
                  />
                )}
                <input
                  value={settings[key] || ""}
                  onChange={(e) =>
                    setSettings({ ...settings, [key]: e.target.value })
                  }
                  className="w-full rounded border border-gray-300 bg-white px-2.5 py-1.5 text-xs"
                />
                <FileUploadButton
                  label="Replace"
                  folder="branding"
                  onUploaded={({ url }) =>
                    setSettings((prev) => ({ ...prev, [key]: url }))
                  }
                />
              </div>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-600">
              Primary Contact Email
            </label>
            <input
              value={settings.contact_email}
              onChange={(e) =>
                setSettings({ ...settings, contact_email: e.target.value })
              }
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-600">
              Primary Contact Phone
            </label>
            <input
              value={settings.contact_phone}
              onChange={(e) =>
                setSettings({ ...settings, contact_phone: e.target.value })
              }
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-600">
              WhatsApp Number (digits only)
            </label>
            <input
              value={settings.whatsapp_number || ""}
              onChange={(e) =>
                setSettings({ ...settings, whatsapp_number: e.target.value })
              }
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-600">
              Header CTA Text
            </label>
            <input
              value={settings.header_cta_text || ""}
              onChange={(e) =>
                setSettings({ ...settings, header_cta_text: e.target.value })
              }
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm"
            />
          </div>
        </div>

        {/* Social Media */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-600">
              Facebook URL
            </label>
            <input
              value={settings.facebook_url || ""}
              onChange={(e) =>
                setSettings({ ...settings, facebook_url: e.target.value })
              }
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-600">
              Instagram URL
            </label>
            <input
              value={settings.instagram_url || ""}
              onChange={(e) =>
                setSettings({ ...settings, instagram_url: e.target.value })
              }
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-600">
              LinkedIn URL
            </label>
            <input
              value={settings.linkedin_url || ""}
              onChange={(e) =>
                setSettings({ ...settings, linkedin_url: e.target.value })
              }
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-600">
              YouTube URL
            </label>
            <input
              value={settings.youtube_url || ""}
              onChange={(e) =>
                setSettings({ ...settings, youtube_url: e.target.value })
              }
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm"
            />
          </div>
        </div>

        {/* Footer & Addresses */}
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-600">
              Footer About Text
            </label>
            <textarea
              rows={3}
              value={settings.footer_about || ""}
              onChange={(e) =>
                setSettings({ ...settings, footer_about: e.target.value })
              }
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">
                Dehradun Campus Address
              </label>
              <textarea
                rows={2}
                value={settings.dehradun_address || ""}
                onChange={(e) =>
                  setSettings({ ...settings, dehradun_address: e.target.value })
                }
                className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">
                Chandigarh Campus Address
              </label>
              <textarea
                rows={2}
                value={settings.chandigarh_address || ""}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    chandigarh_address: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-[#4f2eff] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#3f22d6] disabled:opacity-70"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          Save Settings
        </button>
      </form>
    </div>
  );
}
