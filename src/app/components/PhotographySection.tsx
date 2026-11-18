import { useEffect, useRef } from "react";
import PhotoSwipeLightbox from "photoswipe/lightbox";

const FOREST = "#173A2B";
const TAN = "#E5C7B1";

const PHOTOGRAPHY = [
  {
    id: 1,
    title: "Mountain Window",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
    width: 1200,
    height: 900,
  },
  {
    id: 2,
    title: "Lake View",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
    width: 900,
    height: 900,
  },
  {
    id: 3,
    title: "Forest Valley",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    width: 900,
    height: 900,
  },
  {
    id: 4,
    title: "Alpine Dock",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80",
    width: 900,
    height: 900,
  },
  {
    id: 5,
    title: "Autumn Forest",
    image:
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=900&q=80",
    width: 900,
    height: 900,
  },
];

export function PhotographySection() {
  const galleryRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!galleryRef.current) return;

    const lightbox = new PhotoSwipeLightbox({
      gallery: galleryRef.current,
      children: "a",
      pswpModule: () => import("photoswipe"),
      bgOpacity: 0.96,
      showHideAnimationType: "fade",
      spacing: 0.12,
      padding: { top: 24, bottom: 24, left: 24, right: 24 },
      loop: false,
    });

    lightbox.init();

    return () => {
      lightbox.destroy();
    };
  }, []);

  return (
    <section
      id="photography"
      style={{
        backgroundColor: TAN,
        fontFamily: "Nunito, sans-serif",
        padding: "clamp(20px, 3vw, 40px) 0 36px",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 18px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            margin: "0 0 8px",
          }}
        >
          <div
            style={{
              width: "34px",
              height: "1.5px",
              backgroundColor: FOREST,
              opacity: 0.55,
            }}
          />
          <span
            style={{
              fontSize: "0.78rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: FOREST,
              fontWeight: 700,
              opacity: 0.75,
            }}
          >
            Photography
          </span>
        </div>

        <h2
          style={{
            margin: "0 0 16px",
            fontSize: "clamp(2.2rem, 5vw, 4.5rem)",
            lineHeight: 1,
            letterSpacing: "-0.05em",
            fontFamily: "'Fraunces', serif",
            fontStyle: "italic",
            color: FOREST,
            fontWeight: 500,
          }}
        >
          Photography
        </h2>

        <p
          style={{
            maxWidth: "760px",
            margin: "0 0 30px",
            color: FOREST,
            opacity: 0.7,
            fontSize: "1.05rem",
            lineHeight: 1.6,
          }}
        >
          These are pictures I&apos;ve taken from some personal adventures and also other people&apos;s special moments over the years.
        </p>

        <div
          ref={galleryRef}
          className="pswp-gallery"
          style={{
            display: "grid",
            gridTemplateColumns: "1.7fr 1fr 1fr",
            gridTemplateRows: "repeat(2, minmax(240px, 1fr))",
            gap: "12px",
          }}
        >
          {PHOTOGRAPHY.map((photo, index) => {
            const isLarge = index === 0;

            return (
              <a
                key={photo.id}
                href={photo.image}
                data-pswp-width={photo.width}
                data-pswp-height={photo.height}
                aria-label={`View ${photo.title}`}
                style={{
                  display: "block",
                  textDecoration: "none",
                  gridColumn: isLarge ? "1" : index === 1 ? "2" : index === 2 ? "3" : index === 3 ? "2" : "3",
                  gridRow: isLarge ? "1 / span 2" : index > 2 ? "2" : "1",
                  overflow: "hidden",
                  backgroundColor: "#d9d9d9",
                  borderRadius: "0",
                  boxShadow: "0 0 0 1px rgba(0,0,0,0.03)",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    minHeight: isLarge ? "540px" : "240px",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      transition: "transform 0.35s ease",
                    }}
                    onMouseEnter={(event) => {
                      event.currentTarget.style.transform = "scale(1.04)";
                    }}
                    onMouseLeave={(event) => {
                      event.currentTarget.style.transform = "scale(1)";
                    }}
                  />
                </div>
              </a>
            );
          })}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            padding: "12px 4px 0",
            color: FOREST,
            fontSize: "0.9rem",
            fontStyle: "italic",
            opacity: 0.8,
          }}
        >
          Photos by Luca Bravo
        </div>
      </div>
    </section>
  );
}
