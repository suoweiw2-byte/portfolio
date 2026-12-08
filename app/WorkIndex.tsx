"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ProjectArt } from "./ProjectArt";
import { CategoryArt } from "./CategoryArt";
import { DataStoryArt } from "./DataStoryArt";
import { dataStories } from "./data-stories";
import { projects } from "./projects";
import { workCategories, type WorkCategory } from "./work-categories";

export function WorkIndex() {
  const [active, setActive] = useState<WorkCategory>("design");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    const readHash = () => {
      const category = workCategories.find(item => `#work-${item.id}` === window.location.hash);
      if (category) setActive(category.id);
    };
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, []);

  const select = (id: WorkCategory) => {
    setActive(id);
    window.history.replaceState(null, "", `#work-${id}`);
  };

  return (
    <section className="work-index categorized-work" id="work" aria-labelledby="work-title">
      <header className="work-index-heading">
        <h2 id="work-title">Selected Work</h2>
        <span className="work-index-count">Three directions. One curious mind.</span>
      </header>
      <div className="work-category-tabs" role="tablist" aria-label="Explore work by discipline">
        {workCategories.map((category, index) => (
          <button key={category.id} ref={element => { tabs.current[index] = element; }}
            id={`work-${category.id}`} type="button" role="tab"
            aria-selected={active === category.id} aria-controls={`panel-${category.id}`}
            tabIndex={active === category.id ? 0 : -1}
            className={`work-category-tab work-category-tab-${category.id}`}
            onClick={() => select(category.id)}
            onKeyDown={event => {
              let next = index;
              if (event.key === "ArrowRight") next = (index + 1) % workCategories.length;
              else if (event.key === "ArrowLeft") next = (index + workCategories.length - 1) % workCategories.length;
              else if (event.key === "Home") next = 0;
              else if (event.key === "End") next = workCategories.length - 1;
              else return;
              event.preventDefault();
              select(workCategories[next].id);
              tabs.current[next]?.focus();
            }}>
            <span className="category-tab-number">{category.number} <span aria-hidden="true">/</span></span>
            <span className="category-tab-title">{category.title}</span>
            <span className="category-tab-detail">{category.detail}</span>
            <span className="category-tab-arrow" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      <div id="panel-design" role="tabpanel" aria-labelledby="work-design" hidden={active !== "design"} tabIndex={0}>
        <div className="work-grid">
          {projects.map(project => (
            <article className={`work-entry work-entry-${project.kind}`} key={project.kind}>
              <Link href={project.href} className="work-entry-link" aria-labelledby={`work-${project.kind}-title`} aria-describedby={`work-${project.kind}-description work-${project.kind}-evidence`}>
                <div className="work-entry-content">
                  <p className="work-entry-meta"><span className="work-entry-number">{project.number}</span><span aria-hidden="true">/</span>{project.discipline}</p>
                  <h3 id={`work-${project.kind}-title`}>{project.title}</h3>
                  <p className="work-entry-description" id={`work-${project.kind}-description`}>{project.description}{"result" in project && <span className="work-entry-result">{project.result}</span>}</p>
                  <p className="work-entry-evidence" id={`work-${project.kind}-evidence`}>{project.evidence}</p>
                  <span className="work-open" aria-hidden="true">View case study</span>
                </div>
                <div className="work-entry-image"><ProjectArt kind={project.kind} /></div>
              </Link>
            </article>
          ))}
        </div>
      </div>
      <div id="panel-content" role="tabpanel" aria-labelledby="work-content" hidden={active !== "content"} tabIndex={0}>
        <div className="category-preview category-preview-content">
          <div className="category-preview-copy">
            <p className="category-preview-kicker">Content &amp; Campaigns</p>
            <h3>Stories, frame by frame.</h3>
            <p>Video production, social content, and the thinking behind the story.</p>
            <ul className="category-preview-projects">
              <li><strong>Linden</strong><span>Video production &amp; editing</span></li>
              <li><strong>Social &amp; content strategy</strong><span>Campaign planning &amp; content</span></li>
            </ul>
            <span className="category-preview-status">Full project stories coming soon</span>
          </div>
          <CategoryArt kind="content" />
        </div>
      </div>
      <div id="panel-data" role="tabpanel" aria-labelledby="work-data" hidden={active !== "data"} tabIndex={0}>
        <p className="data-story-intro"><span>Numbers with a narrative.</span> Turning data into visual stories that invite a closer look.</p>
        <div className="work-grid data-story-list">
          {dataStories.map(story => {
            const id = `data-${story.kind}`;
            const body = <>
              <div className="work-entry-content">
                <p className="work-entry-meta"><span className="work-entry-number">{story.number}</span><span aria-hidden="true">/</span>{story.discipline}<span aria-hidden="true">·</span>{story.year}</p>
                <h3 id={`${id}-title`}>{story.title}</h3>
                <p className="work-entry-description" id={`${id}-description`}>{story.description}</p>
                <p className="work-entry-evidence" id={`${id}-evidence`}>{story.evidence}</p>
                {story.href
                  ? <span className="work-open" aria-hidden="true">Read the story</span>
                  : <span className="data-story-soon">Full story coming soon</span>}
              </div>
              <div className="work-entry-image"><DataStoryArt kind={story.kind} /></div>
            </>;
            return (
              <article className={`work-entry work-entry-data work-entry-${story.kind}`} key={story.kind}>
                {story.href
                  ? <Link href={story.href} className="work-entry-link" aria-labelledby={`${id}-title`} aria-describedby={`${id}-description ${id}-evidence`}>{body}</Link>
                  : <div className="work-entry-link data-story-upcoming">{body}</div>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
