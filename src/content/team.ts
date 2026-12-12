export type TeamMember = {
  id: string;
  name: { hy: string; en: string };
  /** Public path, for example "/team/member.jpg". Null shows the round placeholder. */
  imageSrc: string | null;
};

export const team: TeamMember[] = [
  {
    id: "arpi-antonyan",
    name: { hy: "Արփի Անտոնյան", en: "Arpi Antonyan" },
    imageSrc: "/team/arpi-antonyan.jpg",
  },
  {
    id: "irina-hovakimyan",
    name: { hy: "Իրինա Հովակիմյան", en: "Irina Hovakimyan" },
    imageSrc: "/team/irina-hovakimyan.jpg",
  },
  {
    id: "alla-tovmasyan",
    name: { hy: "Ալլա Թովմասյան", en: "Alla Tovmasyan" },
    imageSrc: "/team/alla-tovmasyan.jpg",
  },
  {
    id: "maria-movsisyan",
    name: { hy: "Մարիա Մովսիսյան", en: "Maria Movsisyan" },
    imageSrc: "/team/maria-movsisyan.jpg",
  },
  {
    id: "mane-hovhannisyan",
    name: { hy: "Մանե Հովհաննիսյան", en: "Mane Hovhannisyan" },
    imageSrc: "/team/mane-hovhannisyan.jpg",
  },
];
