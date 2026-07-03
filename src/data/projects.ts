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
  /** Live demo URL, if the project is deployed. Renders above the GitHub link. */
  demo?: string;
  /** Fallback text shown when repo is null. Defaults to "github — coming soon". */
  note?: string;
  stat?: Stat;
}

export const projects: Project[] = [
  {
    id: "cuffless-bp-monitor",
    name: "Blood Pressure Prediction Watch",
    tagline:
      "A wearable watch that estimates continuous blood pressure from biosignals in real time — no cuff required.",
    engineering:
      "Built on Dream Team Engineering's Cardiac Data Device Team — a non-profit student organization partnering with Shands Hospital — with PyTorch models served through an automated AWS (EC2 + S3) pipeline for preprocessing and retraining.",
    tech: ["Python", "PyTorch", "AWS EC2", "AWS S3", "Wearable Hardware"],
    skills: ["python", "pytorch", "aws", "git"],
    repo: null,
    note: "private — Dream Team Engineering research codebase",
  },
  {
    id: "recipematcher",
    name: "RecipeMatcher",
    tagline:
      "Tell it what’s in your fridge — it filters 13,000+ recipes down to what you can actually cook.",
    engineering:
      "Ingredient-matching and filtering over a 13,000-recipe SQLite database, served through a Flask API.",
    tech: ["Python", "Flask", "SQLite", "JavaScript", "HTML/CSS"],
    skills: ["python", "flask", "sqlite", "javascript", "html-css", "git"],
    repo: "https://github.com/tessjaworski/RecipeMatcherWeb",
    demo: "https://recipematcher-40lc.onrender.com/",
    stat: { n: 13000, display: "13,000+", label: "recipes filtered by ingredient" },
  },
  {
    id: "hotel-trivagator",
    name: "Hotel Trivagator",
    tagline:
      "Turns a destination and a few preferences into a personalized multi-day travel itinerary, built on live Google Places data.",
    engineering:
      "Models candidate stops as a graph with NetworkX to sequence each day into a sensible route.",
    tech: ["Python", "Flask", "NetworkX", "Google Places API", "REST APIs", "HTML/CSS"],
    skills: ["python", "flask", "html-css", "git"],
    repo: "https://github.com/Pndwiga11/Hotel-Trivagator/",
  },
];
