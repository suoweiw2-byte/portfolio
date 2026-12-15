export const lindenFilm = {
  id: "EUaisAfsHtY",
  title: "When the Linden Blooms",
  genre: "Creative Direction & AI Filmmaking",
  duration: "1:58",
  href: "/when-the-linden-blooms",
  cover: "/when-the-linden-blooms/Stills/17-homecoming.jpg",
  description: "A father makes a promise at the school bus stop. Decades later, his daughter comes home with a promise of her own. A personal spec film by Suowei Wu, inspired by Linden Digital Marketing.",
};

type Film = {
  id: string;
  title: string;
  genre: string;
  duration: string;
  description: string;
  href?: string;
  cover?: string;
};

export const films: Film[] = [
  lindenFilm,
  {
    id: "A2pLLd2NE_s",
    title: "Cigarettes",
    genre: "Experimental film",
    duration: "7:04",
    description: "Water clouds, an hourglass empties, and strawberries decay. I combined live-action footage with AI-generated imagery to trace the damage smoke leaves behind.",
  },
];
