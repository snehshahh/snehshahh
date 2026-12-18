// Projects.js
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PROJECTS from '../data/projects';
import './Projects.css';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const ProjectMedia = ({ project }) => {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed) {
    return (
      <div className="project-media project-media-empty" aria-hidden="true">
        <span className="project-media-empty-label">Demo coming soon</span>
      </div>
    );
  }

  return (
    <div className="project-media">
      {!loaded && <span className="project-media-skeleton" aria-hidden="true" />}
      <img
        src={`${process.env.PUBLIC_URL}/projects/${project.gif}`}
        alt={project.alt}
        className={`project-gif ${loaded ? 'is-loaded' : ''}`}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
      />
    </div>
  );
};

const ProjectCard = ({ project, index }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(prefersReducedMotion);

  // Each card watches itself. Observing the whole section used to break once
  // the list grew: with a tall section the intersection ratio can never reach
  // the threshold on a short viewport, so nothing ever revealed. A card is
  // always smaller than the screen, and once shown it stays shown.
  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: '0px 0px -8% 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shown]);

  return (
    <article
      ref={ref}
      className={`project-card ${shown ? 'is-shown' : ''}`}
      style={{ '--i': index % 2 }}
    >
      <Link className="project-media-link" to={project.detail ? `/projects/${project.slug}` : '#'}
            tabIndex={project.detail ? 0 : -1} aria-hidden={project.detail ? undefined : true}>
        <ProjectMedia project={project} />
      </Link>

      <div className="project-body">
        <p className="project-meta">
          <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
          {project.period && <span>{project.period}</span>}
          <span>{project.role}</span>
        </p>

        <h3 className="project-title">
          {project.title}
          {project.badge && <span className="project-badge">{project.badge}</span>}
        </h3>

        <p className="project-description">{project.description}</p>

        {project.metrics && (
          <dl className="project-metrics">
            {project.metrics.map((metric) => (
              <div className="project-metric" key={metric.label}>
                <dt className="project-metric-value">{metric.value}</dt>
                <dd className="project-metric-label">{metric.label}</dd>
              </div>
            ))}
          </dl>
        )}

        <ul className="project-tags">
          {project.tags.map((tag) => (
            <li className="project-tag" key={tag}>{tag}</li>
          ))}
        </ul>

        <div className="project-actions">
          {project.detail && (
            <Link className="project-link" to={`/projects/${project.slug}`}>
              Read the case study &rarr;
            </Link>
          )}
          {project.link && (
            <a className="project-link project-link-external" href={project.link}
               target="_blank" rel="noopener noreferrer">
              {project.linkLabel || 'View project'} &rarr;
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  const headingRef = useRef(null);
  const [headingShown, setHeadingShown] = useState(prefersReducedMotion);

  useEffect(() => {
    const el = headingRef.current;
    if (!el || headingShown || typeof IntersectionObserver === 'undefined') {
      setHeadingShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setHeadingShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [headingShown]);

  return (
    <div className="container projects-section">
      <header ref={headingRef} className={`projects-heading ${headingShown ? 'is-shown' : ''}`}>
        <span className="section-eyebrow">Selected work</span>
        <h2>Projects</h2>
        <p className="projects-count">{PROJECTS.length} shipped</p>
      </header>

      <div className="projects-grid">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
