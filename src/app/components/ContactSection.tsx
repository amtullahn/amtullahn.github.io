import { ArrowUpRight, CalendarDays, Mail } from "lucide-react";
import { SOCIAL_LINKS } from "../data/socialLinks";

const FOREST = "#173A2B";
const TERRA = "#CB6B4D";
const PEACH = "#FBE8D8";
const TAN = "#E5C7B1";

const CALENDLY_URL = "https://calendly.com/amtullahn";
const EMAIL = "amtullah.naalwala@gmail.com";

export function ContactSection() {
  return (
    <section
      id="contact"
      style={{
        backgroundColor: PEACH,
        fontFamily: "Nunito, sans-serif",
        padding: "clamp(64px, 10vw, 112px) clamp(20px, 6vw, 80px)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-3">
          <div style={{ width: "32px", height: "1.5px", backgroundColor: TERRA }} />
          <span
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.22em",
              color: FOREST,
              textTransform: "uppercase",
              opacity: 0.55,
              fontWeight: "700",
            }}
          >
            Contact
          </span>
        </div>

        <h2
          style={{
            fontFamily: "'Fraunces', serif",
            color: FOREST,
            fontSize: "clamp(1.9rem, 4.8vw, 2.9rem)",
            fontStyle: "italic",
            lineHeight: "1.2",
            marginBottom: "clamp(36px, 5vw, 56px)",
          }}
        >
          Get in touch
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-[0.78fr_1.22fr] gap-6 lg:gap-8 items-stretch">
          <div
            className="flex flex-col"
            style={{
              backgroundColor: FOREST,
              borderRadius: "18px",
              padding: "clamp(28px, 4vw, 42px)",
              color: PEACH,
              minHeight: "620px",
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontSize: "clamp(2.1rem, 5vw, 3.5rem)",
                  fontStyle: "italic",
                  lineHeight: "1.08",
                  marginBottom: "18px",
                }}
              >
                Let&apos;s build something together.
              </h2>
              <p style={{ opacity: 0.68, lineHeight: "1.75", maxWidth: "430px", fontSize: "0.95rem" }}>
                Whether you're looking to collaborate, discuss a project idea, or you're dropping by to say hello — I'd love to hear from you! 
              </p>
            </div>

            <div className="mt-10 space-y-3">
              <a
                href={`mailto:${EMAIL}`}
                className="group flex items-center justify-between transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  textDecoration: "none",
                  color: PEACH,
                  border: "1px solid rgba(251,232,216,0.14)",
                  borderRadius: "12px",
                  padding: "15px 16px",
                  backgroundColor: "rgba(251,232,216,0.05)",
                }}
              >
                <span className="flex items-center gap-3">
                  <Mail size={17} strokeWidth={1.8} style={{ color: TAN }} />
                  <span style={{ fontSize: "0.86rem", wordBreak: "break-word" }}>{EMAIL}</span>
                </span>
                <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  textDecoration: "none",
                  color: PEACH,
                  border: "1px solid rgba(251,232,216,0.14)",
                  borderRadius: "12px",
                  padding: "15px 16px",
                  backgroundColor: "rgba(251,232,216,0.05)",
                }}
              >
                <span className="flex items-center gap-3">
                  <CalendarDays size={17} strokeWidth={1.8} style={{ color: TAN }} />
                  <span style={{ fontSize: "0.86rem" }}>View my calendar</span>
                </span>
                <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            <div className="mt-auto pt-10">
              <p
                style={{
                  fontSize: "0.66rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  opacity: 0.38,
                  marginBottom: "14px",
                  fontWeight: "700",
                }}
              >
                Find me elsewhere
              </p>
              <div className="flex gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex items-center justify-center transition-all duration-200 hover:-translate-y-1"
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "50%",
                      color: PEACH,
                      border: "1px solid rgba(251,232,216,0.16)",
                      backgroundColor: "rgba(251,232,216,0.05)",
                    }}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#fff",
              borderRadius: "18px",
              border: "1px solid rgba(23,58,43,0.09)",
              boxShadow: "0 4px 24px rgba(23,58,43,0.07)",
              overflow: "hidden",
              height: "520px",
            }}
          >
            <iframe
              title="Schedule time with Amtullah"
              src={`${CALENDLY_URL}?hide_gdpr_banner=1&background_color=fbe8d8&text_color=173a2b&primary_color=cb6b4d`}
              width="100%"
              height="520px"
              style={{ border: 0, display: "block" }}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
