import Link from "next/link";
import { AppShell } from "@/components/AppShell";

export default function NotFoundPage() {
  return (
    <AppShell>
      <div className="max-w-lg mx-auto px-4 py-20 text-center space-y-4">
        <div className="text-xs font-mono-tech text-sky-700 font-semibold">ERROR 404</div>
        <h1 className="text-2xl font-bold text-slate-900">Sector Not Found</h1>
        <p className="text-sm text-slate-600">
          The requested VOLT FORGE route does not exist.
        </p>
        <Link
          href="/campus"
          className="inline-block px-4 py-2 rounded-lg bg-sky-600 text-white font-semibold text-xs"
        >
          Back to Campus Dashboard
        </Link>
      </div>
    </AppShell>
  );
}
