import { LangProvider } from "@/components/LangProvider";
import { AccessibilityProvider } from "@/components/AccessibilityProvider";
import { AccessibilityBar } from "@/components/AccessibilityBar";
import { DeviceInit } from "@/components/DeviceInit";
import { StudentTopNavigation } from "@/components/StudentTopNavigation";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <LangProvider>
      <AccessibilityProvider>
        <DeviceInit />
        <div className="flex min-h-screen flex-col">
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <StudentTopNavigation />
          <main id="main" className="flex-1">
            {children}
          </main>
          <AccessibilityBar />
        </div>
      </AccessibilityProvider>
    </LangProvider>
  );
}
