import { ArrowUpRight, Clock } from "lucide-react";

const FOREST = "#173A2B";
const SAGE = "#5A7969";
const TERRA = "#CB6B4D";
const PEACH = "#FBE8D8";
const TAN = "#E5C7B1";

const SUBSTACK_PROFILE = "https://substack.com/@tullstellsall";
const SUBSTACK_PUBLICATION = "https://tullstellsall.substack.com";
const FEATURED_ARTICLE = "https://tullstellsall.substack.com/p/somewhere-to-land";

export function BlogSection() {
  return (
    <section id="blog" style={{ backgroundColor: "#fff",
      fontFamily: "Nunito, sans-serif",
      padding: "clamp(64px, 10vw, 112px) clamp(20px, 6vw, 80px)" }}>

      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-3">
          <div style={{ width: "32px", height: "1.5px", backgroundColor: TERRA }}/>
          <span style={{ fontSize: "0.7rem", letterSpacing: "0.22em", color: FOREST,
            textTransform: "uppercase", opacity: 0.55, fontWeight: "700" }}>
            Writing
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-3">
          <h2 style={{ fontFamily: "'Fraunces', serif", color: FOREST,
            fontSize: "clamp(1.9rem, 4.8vw, 2.9rem)", fontStyle: "italic", lineHeight: "1.2" }}>
            My Substack
          </h2>
         
        </div>

        <p style={{ color: FOREST, opacity: 0.5, fontSize: "0.93rem",
          marginBottom: "clamp(36px, 5vw, 56px)", maxWidth: "480px", lineHeight: "1.7" }}>
          Thoughts on life, technology, and everything in between.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-5 items-stretch">
          <a href={FEATURED_ARTICLE} target="_blank" rel="noopener noreferrer"
             className="group block transition-all duration-300 hover:-translate-y-1"
             style={{ textDecoration: "none" }}>
            <article style={{ backgroundColor: PEACH, borderRadius: "16px",
              padding: "clamp(28px, 5vw, 44px)", height: "100%", minHeight: "360px",
              display: "flex", flexDirection: "column", border: "1px solid rgba(23,58,43,0.08)",
              boxShadow: "0 4px 20px rgba(23,58,43,0.06)" }}>
              <div className="flex items-center justify-between mb-10">
                <span style={{ fontSize: "0.67rem", color: TERRA,
                  backgroundColor: "rgba(203,107,77,0.10)", padding: "4px 11px",
                  borderRadius: "100px", letterSpacing: "0.07em", fontWeight: "700" }}>
                  Personal Essay
                </span>
                <span style={{ fontFamily: "'Fraunces', serif", fontSize: "1.5rem",
                  color: "rgba(23,58,43,0.1)", fontWeight: "700", lineHeight: "1" }}>
                  01
                </span>
              </div>

              <h3 style={{ fontFamily: "'Fraunces', serif", color: FOREST,
                fontSize: "clamp(1.55rem, 3vw, 2.25rem)", lineHeight: "1.18", marginBottom: "10px" }}>
                Somewhere to Land
              </h3>
              <p style={{ color: TERRA, fontFamily: "'Fraunces', serif",
                fontStyle: "italic", fontSize: "1rem", marginBottom: "22px" }}>
                Volume one of many
              </p>
              <p style={{ color: "#3D5248", fontSize: "0.92rem", lineHeight: "1.75", maxWidth: "590px", flex: 1 }}>
                On growing up surrounded by stories, collecting experiences, and finding
                that sharing life in words is how I make sense of it—and make room for
                others to find meaning in theirs.
              </p>

              <div className="flex items-center justify-between pt-5"
                   style={{ borderTop: "1px solid rgba(23,58,43,0.09)", marginTop: "26px" }}>
                <div className="flex items-center gap-3">
                  <span style={{ fontSize: "0.74rem", color: FOREST, opacity: 0.5 }}>Jun 26, 2026</span>
                  <span style={{ color: TAN }}>·</span>
                  <div className="flex items-center gap-1" style={{ color: FOREST, opacity: 0.45 }}>
                    <Clock size={10} strokeWidth={2}/>
                    <span style={{ fontSize: "0.74rem" }}>2 min read</span>
                  </div>
                </div>
                <ArrowUpRight size={18} strokeWidth={1.8} style={{ color: FOREST, opacity: 0.55 }}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"/>
              </div>
            </article>
          </a>

          <div style={{ backgroundColor: "#fff", borderRadius: "16px",
            border: "1px solid rgba(23,58,43,0.09)", boxShadow: "0 2px 14px rgba(23,58,43,0.05)",
            padding: "clamp(18px, 3vw, 28px)", display: "flex", flexDirection: "column" }}>
            <div className="flex items-center justify-between mb-4">
              <span style={{ color: SAGE, fontSize: "0.67rem", letterSpacing: "0.12em",
                textTransform: "uppercase", fontWeight: "700" }}>Subscribe</span>
              <span style={{ color: FOREST, fontSize: "0.72rem", opacity: 0.45 }}>By Amtullah</span>
            </div>
            <iframe
              title="Subscribe to Amtullah on Substack"
              src={`${SUBSTACK_PUBLICATION}/embed`}
              width="100%"
              height="320"
              style={{ border: "1px solid rgba(23,58,43,0.08)", borderRadius: "10px",
                background: "white", flex: 1, minHeight: "320px" }}
              loading="lazy"
            />
          </div>
        </div>

        <div className="flex justify-center mt-12">
          <a href={SUBSTACK_PUBLICATION} target="_blank" rel="noopener noreferrer"
             className="flex items-center gap-2 transition-all duration-200 hover:opacity-75"
             style={{ backgroundColor: FOREST, color: PEACH, padding: "13px 28px",
               borderRadius: "100px", fontSize: "0.85rem", textDecoration: "none",
               fontWeight: "700", letterSpacing: "0.03em",
               boxShadow: "0 4px 16px rgba(23,58,43,0.2)" }}>
            Read on Substack <ArrowUpRight size={15} strokeWidth={2.5}/>
          </a>
        </div>
      </div>
    </section>
  );
}
