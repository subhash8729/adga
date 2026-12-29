import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppWidget } from "@/components/layout/WhatsAppWidget";
import { getSiteSettings } from "@/services/public-data";

export async function PublicShell({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar settings={settings} />
      <main
        className="flex-1"
        style={{ paddingTop: "var(--navbar-height, 96px)" }}
      >
        {children}
      </main>
      <Footer settings={settings} />
      <WhatsAppWidget phoneNumber={settings.whatsapp_number || "919119755757"} />
    </div>
  );
}
