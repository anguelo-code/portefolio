export type VolunteerExperience = {
  organization: string;
  role: string;
  period: string;
  description: string;
};

export const volunteering: VolunteerExperience[] = [
  {
    organization: "YDrone · Paris Ynov Campus",
    role: "Chef de projet",
    period: "2026 — 2027",
    description:
      "Coordination d’une équipe étudiante autour de projets liés aux drones, organisation de réparations et de formations, et participation aux activités et partenariats.",
  },
  {
    organization: "ISEN Nantes · Paris Ynov Campus",
    role: "Délégué de promotion",
    period: "2023 — 2024 · 2026 — 2027",
    description:
      "Relais entre les étudiants, les professeurs et l’administration.",
  },
  {
    organization: "Bureau des étudiants · Paris Ynov Campus",
    role: "Vice-président",
    period: "2025 — 2027",
    description:
      "Organisation d’événements, coordination logistique, gestion de budget et échanges avec les prestataires.",
  },
  {
    organization: "ISEN Nantes",
    role: "Ambassadeur",
    period: "2023 — 2024",
    description:
      "Participation aux actions de communication destinées aux futurs élèves et présentation de l’école.",
  },
];
