import { useEffect, useRef, useState } from "react";
import PhotoSwipeLightbox from "photoswipe/lightbox";

const FOREST = "#173A2B";
const TAN = "#E5C7B1";

const PHOTO_MODULES = import.meta.glob<string>(
  "../assets/photography/*.{jpg,jpeg,png,webp}",
  { eager: true, query: "?url", import: "default" }
);

const PHOTO_SOURCES = Object.entries(PHOTO_MODULES).map(([path, image], index) => ({
  id: index + 1,
  title: titleFromFilename(path.split("/").pop() || `Photo ${index + 1}`),
  image,
}));

type Photo = {
  id: number;
  title: string;
  image: string;
  width: number;
  height: number;
};

function titleFromFilename(filename: string) {
  return filename
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

async function getPhotoSize(src: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight });
    image.onerror = () => resolve({ width: 1200, height: 800 });
    image.src = src;
  });
}

export function PhotographySection() {
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const [photos, setPhotos] = useState<Photo[]>([]);

  useEffect(() => {
    let cancelled = false;

    Promise.all(
      PHOTO_SOURCES.map(async (photo) => {
        const size = await getPhotoSize(photo.image);
        return { ...photo, ...size };
      })
    ).then((loadedPhotos) => {
      if (!cancelled) setPhotos(loadedPhotos);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!galleryRef.current || photos.length === 0) return;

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
  }, [photos]);

  return (
    <section
      id="photography"
      onContextMenu={(event) => event.preventDefault()}
      style={{
        backgroundColor: TAN,
        fontFamily: "Nunito, sans-serif",
        padding: "clamp(20px, 3vw, 40px) 0 36px",
      }}
    >
      <style>{`
        .photography-grid {
          grid-auto-flow: dense;
          grid-auto-rows: 220px;
        }

        .photography-grid-item {
          grid-row: span 1;
        }

        .photography-grid-item--portrait {
          grid-row: span 2;
        }

        @media (max-width: 900px) {
          .photography-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            grid-auto-rows: 220px;
          }
        }

        @media (max-width: 600px) {
          .photography-grid {
            grid-template-columns: 1fr !important;
            grid-auto-rows: 420px;
            gap: 8px !important;
          }

          .photography-grid-item,
          .photography-grid-item--portrait {
            grid-row: span 1;
          }
        }
      `}</style>

      <div
        style={{
          maxWidth: "1100px",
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
            fontSize: "clamp(1.9rem, 4.8vw, 2.9rem)",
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
          className="pswp-gallery photography-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gridAutoRows: "220px",
            gap: "12px",
            userSelect: "none",
            WebkitUserSelect: "none",
          }}
        >
          {photos.map((photo) => {
            const isPortrait = photo.height > photo.width;

            return (
              <a
                key={photo.id}
                href={photo.image}
                data-pswp-width={photo.width}
                data-pswp-height={photo.height}
                aria-label={`View ${photo.title}`}
                onContextMenu={(event) => event.preventDefault()}
                className={`photography-grid-item${isPortrait ? " photography-grid-item--portrait" : ""}`}
                style={{
                  display: "block",
                  textDecoration: "none",
                  overflow: "hidden",
                  backgroundColor: TAN,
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
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    draggable={false}
                    onContextMenu={(event) => event.preventDefault()}
                    onDragStart={(event) => event.preventDefault()}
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
      </div>
    </section>
  );
}
