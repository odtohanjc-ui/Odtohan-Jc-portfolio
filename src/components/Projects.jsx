import { useCallback, useState } from "react";

const projects = [
  {
    src: "/project1.png",
    alt: "CSS Shape House",
    title: "CSS Shape House",
  },
  {
    src: "/project2.png",
    alt: "Multiplication Table",
    title: "Multiplication Table",
  },
  {
    src: "/project3.png",
    alt: "Enrollment Form",
    title: "Enrollment Form",
  },
  {
    src: "/project4.png",
    alt: "OneTapAway",
    title: "OneTapAway",
  },
];

const CARD_WIDTH = 280;
const CARD_GAP = 24;

export default function Projects() {
  const [index, setIndex] = useState(0);
  const total = projects.length;

  const goPrev = useCallback(
    () => setIndex((i) => (i - 1 + total) % total),
    [total]
  );
  const goNext = useCallback(
    () => setIndex((i) => (i + 1) % total),
    [total]
  );

  const trackOffset = index * (CARD_WIDTH + CARD_GAP);

  return (
    <>
      <h4 id="projects">Past Projects:</h4>

      <div className="project-carousel">
        <div className="carousel-viewport">
          <div
            className="carousel-track"
            style={{ transform: `translateX(-${trackOffset}px)` }}
          >
            {projects.map((project, i) => (
              <article
                key={project.src}
                className={
                  i === index ? "project-card active" : "project-card"
                }
              >
                <div className="project-card-photo">
                  <img src={project.src} alt={project.alt} />
                </div>
                <div className="project-card-body">
                  <h3>{project.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="carousel-controls">
          <button
            type="button"
            className="carousel-arrow"
            onClick={goPrev}
            aria-label="Previous project"
          >
            ‹
          </button>

          <div className="carousel-dots" role="tablist" aria-label="Choose project">
            {projects.map((project, i) => (
              <button
                key={project.src}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={project.title}
                className={i === index ? "carousel-dot active" : "carousel-dot"}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>

          <button
            type="button"
            className="carousel-arrow"
            onClick={goNext}
            aria-label="Next project"
          >
            ›
          </button>
        </div>
      </div>
    </>
  );
}
