import type { SkillId } from "./skills";

/** A headline metric. `n` animates 0→n on scroll; `null` renders static. */
export interface Stat {
  n: number | null;
  /** Final rendered text, e.g. "25%" or "millions". `{n}` is replaced by the counter. */
  display: string;
  label: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  team?: string;
  location: string;
  start: string;
  end: string;
  /** One line shown collapsed — the impact headline. */
  summary: string;
  /** Full detail shown expanded. */
  bullets: string[];
  stats?: Stat[];
  skills: SkillId[];
}

export const experience: Experience[] = [
  {
    id: "citi",
    company: "Citi",
    role: "Software Engineer Intern",
    team: "Markets Technology",
    location: "Tampa, FL",
    start: "Jun 2026",
    end: "Present",
    summary: "Observability within Prime Analytics Markets Technology",
    bullets: [
      "In progress.",
    ],
    skills: ["python", "airflow", "git", "grafana", "sql"],
  },
  {
    id: "dream-team",
    company: "Dream Team Engineering",
    role: "Software Engineer",
    team: "Cardiac Data Device Team",
    location: "Gainesville, FL",
    start: "Aug 2025",
    end: "Present",
    summary:
      "Real-time blood-pressure prediction from wearable biosignals — no cuff required.",
    bullets: [
      "Built PyTorch models that estimate continuous blood pressure from wearable biosignal streams.",
      "Designed an AWS pipeline (EC2 + S3) that automates preprocessing and model training, turning a manual research workflow into a repeatable one.",
    ],
    skills: ["python", "pytorch", "aws"],
  },
  {
    id: "gartner",
    company: "Gartner",
    role: "Software Engineer Intern",
    location: "Remote",
    start: "Aug 2025",
    end: "Dec 2025",
    summary:
      "Real-time anomaly detection over millions of daily website KPI events.",
    bullets: [
      "Built scalable Python/SQL pipelines processing millions of website KPI events every day.",
      "Shipped real-time anomaly detection that replaced manual reviews and cut detection latency by 25%.",
      "Created Grafana dashboards with custom JavaScript visualizations, enabling 20% faster incident response.",
    ],
    stats: [
      { n: 25, display: "25%", label: "lower detection latency" },
      { n: 20, display: "20%", label: "faster incident response" },
      { n: null, display: "millions", label: "of KPI events daily" },
    ],
    skills: ["python", "sql", "javascript", "grafana"],
  },
  {
    id: "uf-dsai",
    company: "UF Data Science & AI Lab",
    role: "ML Research Assistant",
    location: "Gainesville, FL",
    start: "Jan 2025",
    end: "Aug 2025",
    summary:
      "Coastal storm-surge prediction from large-scale climate datasets.",
    bullets: [
      "Processed large-scale climate datasets with Python and xarray for coastal storm-surge prediction.",
      "Trained CNN-LSTM models in PyTorch on GPU clusters, beating the baseline RMSE by 15%.",
      "Cut combined preprocessing and training time by 30% with multithreading and parallel processing.",
    ],
    stats: [
      { n: 15, display: "15%", label: "lower RMSE vs. baseline" },
      { n: 30, display: "30%", label: "faster preprocess + train" },
    ],
    skills: ["python", "xarray", "pytorch", "numpy", "pandas", "tensorflow"],
  },
];
