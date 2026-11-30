import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useCourses, categories } from "../data/courses";

export default function Courses() {
  const [activeCategory, setActiveCategory] = useState("Alle");
  const courses = useCourses() ?? [];
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash || courses.length === 0) return;
    document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ block: "start" });
  }, [hash, courses]);

  const filtered = activeCategory === "Alle"
    ? courses
    : courses.filter(c => c.category === activeCategory);

  return (
    <div style={{ backgroundColor: "var(--background)" }}>
      <section className="mx-auto max-w-[1264px] px-5 pt-8 pb-5 sm:px-8 sm:pt-12">
        <h1
          style={{
            fontFamily: "Fraunces, Georgia, serif",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 600,
            lineHeight: 1.15,
          }}
        >
          Töpferkurse
        </h1>
        <p className="mt-3 max-w-[36rem] text-base leading-relaxed text-[var(--muted-foreground)]">
          An der Drehscheibe oder von Hand: In kleinen Gruppen könnt ihr das Töpfern
          ausprobieren oder eure Technik vertiefen.
        </p>

        <div
          className="mt-6 flex flex-wrap gap-2"
          role="group"
          aria-label="Kurse filtern"
        >
          {categories.map(cat => (
            <button
              key={cat}
              type="button"
              aria-pressed={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className="min-h-11 cursor-pointer rounded-full px-4 text-sm transition-colors hover:bg-[var(--card)]"
              style={{
                backgroundColor: activeCategory === cat ? "var(--card)" : undefined,
                color: activeCategory === cat ? "var(--foreground)" : "var(--muted-foreground)",
                fontWeight: activeCategory === cat ? 600 : 400,
              }}
            >
              {cat}
            </button>
          ))}
        </div>

      </section>

      <section className="bg-[#f8f3eb]" aria-label="Kursübersicht">
        <div className="mx-auto max-w-[1264px] px-5 pt-8 pb-16 sm:px-8">
          <div
            className="w-full md:w-3/4"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "2rem",
            }}
          >
            {filtered.map(course => (
              <article
                key={course.id}
                id={`kurs-${course.id}`}
                className="not-first:border-t not-first:border-[var(--border)] not-first:pt-8"
                style={{
                  scrollMarginTop: "7rem",
                  minWidth: 0,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {/* Level tag */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1.25rem" }}>
                  <span
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: 500,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "var(--accent)",
                    }}
                  >
                    {course.level}
                  </span>
                  {course.spotsLeft <= 2 && (
                    <span style={{ fontSize: "0.7rem", fontWeight: 500, color: "var(--primary)", letterSpacing: "0.06em" }}>
                      Nur noch {course.spotsLeft} Platz{course.spotsLeft === 1 ? "" : ""}!
                    </span>
                  )}
                </div>

                <h2
                  style={{
                    fontFamily: "Fraunces, Georgia, serif",
                    fontSize: "clamp(1.5rem, 3vw, 2rem)",
                    fontWeight: 600,
                    marginBottom: "0.75rem",
                    lineHeight: 1.25,
                    flex: "0 0 auto",
                  }}
                >
                  {course.title}
                </h2>
                {(course.longDescription?.trim() || course.description?.trim()) && (
                  <details style={{ marginBottom: "1rem" }}>
                    <summary style={{ cursor: "pointer", color: "var(--primary)", fontSize: "0.875rem", fontWeight: 500 }}>
                      Kursbeschreibung
                    </summary>
                    <div
                      style={{
                        fontSize: "0.875rem",
                        color: "var(--muted-foreground)",
                        lineHeight: 1.65,
                        overflowWrap: "anywhere",
                        marginTop: "0.65rem",
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.65rem",
                      }}
                    >
                      {(course.longDescription?.trim() || course.description || "")
                        .trim()
                        .split(/\r?\n[\t ]*\r?\n(?:[\t ]*\r?\n)*/)
                        .filter(Boolean)
                        .map((paragraph, index) => (
                          <p key={index} style={{ margin: 0, whiteSpace: "pre-line" }}>
                            {paragraph.trim()}
                          </p>
                        ))}
                    </div>
                  </details>
                )}

                {/* Meta grid */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))",
                    gap: "0.625rem 1.25rem",
                    marginBottom: "1rem",
                    fontSize: "0.8125rem",
                  }}
                >
                  <div>
                    <p style={{ color: "var(--muted-foreground)", fontSize: "0.7rem", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "0.2rem" }}>Datum</p>
                    <p style={{ fontWeight: 500 }}>{course.date}</p>
                  </div>
                  <div>
                    <p style={{ color: "var(--muted-foreground)", fontSize: "0.7rem", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "0.2rem" }}>Dauer</p>
                    <p style={{ fontWeight: 500 }}>{course.duration}</p>
                  </div>
                  <div>
                    <p style={{ color: "var(--muted-foreground)", fontSize: "0.7rem", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "0.2rem" }}>Gruppe</p>
                    <p style={{ fontWeight: 500 }}>max. {course.maxParticipants} Personen</p>
                  </div>
                  <div>
                    <p style={{ color: "var(--muted-foreground)", fontSize: "0.7rem", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "0.2rem" }}>Preis</p>
                    <p style={{ fontWeight: 600, color: "var(--primary)" }}>€ {course.price}</p>
                  </div>
                </div>

                <a
                  href={`mailto:hello@julspottery.de?subject=Anmeldung: ${encodeURIComponent(course.title)}&body=Hallo,%0A%0Aich möchte mich gerne für den Kurs "${encodeURIComponent(course.title)}" am ${encodeURIComponent(course.date)} anmelden.%0A%0AMein Name: %0A%0AVielen Dank!`}
                  style={{
                    display: "inline-block",
                    alignSelf: "flex-start",
                    maxWidth: "100%",
                    textAlign: "center",
                    padding: "0.75rem 1.5rem",
                    borderRadius: "999px",
                    backgroundColor: "var(--primary)",
                    color: "var(--primary-foreground)",
                    fontSize: "0.8125rem",
                    fontWeight: 500,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    transition: "opacity 0.2s",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
                  onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
                >
                  Jetzt per Mail anmelden
                </a>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "4rem 0", color: "var(--muted-foreground)" }}>
              <p>Keine Kurse in dieser Kategorie geplant.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}