import type { SkillId } from "./skills";
import type { Stat } from "./experience";

export interface Project {
  id: string;
  name: string;
  /** What it does for a user, in one sentence. */
  tagline: string;
  /** The interesting engineering decision. */
  engineering: string;
  /** Display tags — may include tech that isn't a skill chip (e.g. NetworkX). */
  tech: string[];
  /** Skill ids for cross-highlighting with the skills section. */
  skills: SkillId[];
  /** TODO(tess): add GitHub repo URLs. null renders the card without a link. */
  repo: string | null;
  stat?: Stat;
}

export const projects: Project[] = [
  {
    id: "hotel-trivagator",
    name: "Hotel Trivagator",
    tagline:
      "Turns a destination and a few preferences into a personalized multi-day travel itinerary, built on live Google Places data.",
    engineering:
      "Models candidate stops as a graph with NetworkX to sequence each day into a sensible route.",
    tech: ["Python", "Flask", "NetworkX", "Google Places API", "REST APIs", "HTML/CSS"],
    skills: ["python", "flask", "html-css"],
    repo: null,
  },
  {
    id: "recipematcher",
    name: "RecipeMatcher",
    tagline:
      "Tell it what’s in your fridge — it filters 13,000+ recipes down to what you can actually cook.",
    engineering:
      "Ingredient-matching and filtering over a 13,000-recipe SQLite database, served through a Flask API.",
    tech: ["Python", "Flask", "SQLite", "JavaScript", "HTML/CSS"],
    skills: ["python", "flask", "sqlite", "javascript", "html-css"],
    repo: null,
    stat: { n: 13000, display: "13,000+", label: "recipes filtered by ingredient" },
  },
];
