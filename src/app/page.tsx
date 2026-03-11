import Link from "next/link";
import { getAllLandings } from "@/lib/content";
import { Logo } from "@/components/Logo";

export default function HomePage() {
  const landings = getAllLandings();

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 py-12"
      style={{ background: "var(--color-bg)" }}
    >
      <div className="max-w-2xl w-full">
        <div className="mb-12">
          <Logo />
          <h1
            className="text-2xl font-bold mt-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Documentos Estratégicos
          </h1>
          <p className="text-sm mt-2" style={{ color: "var(--color-text-muted)" }}>
            Landing pages para reuniones, comités y presentaciones.
          </p>
        </div>

        <div className="space-y-3">
          {landings.length === 0 ? (
            <p style={{ color: "var(--color-text-muted)" }}>
              No hay documentos aún. Agrega un archivo JSON en /content/.
            </p>
          ) : (
            landings.map((landing) => (
              <Link
                key={landing.slug}
                href={`/${landing.slug}`}
                className="block p-5 transition-all duration-200 hover:-translate-y-0.5 no-underline"
                style={{
                  background: "var(--color-card-bg)",
                  border: "1px solid var(--color-card-border)",
                  borderRadius: "var(--radius-lg)",
                  color: "var(--color-text)",
                }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h2
                      className="text-base font-semibold"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {landing.title}
                    </h2>
                    <p
                      className="text-sm mt-1"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {landing.subtitle}
                    </p>
                  </div>
                  <div className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                    {landing.date}
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
