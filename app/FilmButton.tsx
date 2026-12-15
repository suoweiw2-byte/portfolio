"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import type { films } from "./films";

type Film = typeof films[number];

export function FilmButton({ film, children }: { film: Film; children?: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  if (film.href) {
    return (
      <Link href={film.href} className={children ? "film-cover" : "film-inline"}
        aria-label={film.title} draggable={false}>
        {children ?? film.title}
      </Link>
    );
  }
  return (
    <>
      <button type="button" className={children ? "film-cover" : "film-inline"} aria-haspopup="dialog"
        aria-label={`Play ${film.title}`} onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}>
        {children ?? film.title}
      </button>
      <dialog ref={dialog} aria-label={film.title} className="harbor-screen"
        onClose={() => setOpen(false)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div>
          <header>{film.title}<button type="button" aria-label="Close film" onClick={() => dialog.current?.close()}>×</button></header>
          {open && <iframe title={film.title} src={`https://www.youtube-nocookie.com/embed/${film.id}?autoplay=1&rel=0`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin" />}
          <p>{film.description}</p>
          <a href={`https://www.youtube.com/watch?v=${film.id}`} target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
        </div>
      </dialog>
    </>
  );
}
