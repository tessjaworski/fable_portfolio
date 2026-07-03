/**
 * Skill ids are the shared vocabulary for cross-highlighting:
 * experience entries and projects declare the ids they use, and the
 * skills section renders one chip per id. Add a new skill here first.
 */
export type SkillId =
  | "python"
  | "java"
  | "cpp"
  | "javascript"
  | "html-css"
  | "sql"
  | "spring-boot"
  | "flask"
  | "pytorch"
  | "tensorflow"
  | "numpy"
  | "pandas"
  | "xarray"
  | "git"
  | "aws"
  | "sqlite"
  | "grafana";

export interface Skill {
  id: SkillId;
  label: string;
}

export interface SkillGroup {
  label: string;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    skills: [
      { id: "python", label: "Python" },
      { id: "java", label: "Java" },
      { id: "cpp", label: "C++" },
      { id: "javascript", label: "JavaScript" },
      { id: "html-css", label: "HTML/CSS" },
      { id: "sql", label: "SQL" },
    ],
  },
  {
    label: "Frameworks & libraries",
    skills: [
      { id: "spring-boot", label: "Spring Boot" },
      { id: "flask", label: "Flask" },
      { id: "pytorch", label: "PyTorch" },
      { id: "tensorflow", label: "TensorFlow" },
      { id: "numpy", label: "NumPy" },
      { id: "pandas", label: "Pandas" },
      { id: "xarray", label: "xarray" },
    ],
  },
  {
    label: "Tools & platforms",
    skills: [
      { id: "git", label: "Git" },
      { id: "aws", label: "AWS" },
      { id: "sqlite", label: "SQLite" },
      { id: "airflow", label: "Apache Airflow" },
      { id: "grafana", label: "Grafana" },
    ],
  },
];
