import MetaIcon from "./MetaIcon";
import styles from "../page.module.css";

const tools = [
  { name: "Github", slug: "github" },
  { name: "Bash", slug: "gnubash" },
  { name: "Vim", slug: "vim" },
  { name: "Figma", slug: "figma" },
  { name: "GraphQL", slug: "graphql" },
  { name: "PostgreSQL", slug: "postgresql" },
  { name: "Azure", slug: "microsoftazure" },
  { name: "Firebase", slug: "firebase" },
  { name: "Nextjs", slug: "nextdotjs" },
  { name: "Canva", slug: "canva" },
  { name: "Slack", slug: "slack" },
  { name: "Typescript", slug: "typescript" },
  { name: "VSCode", slug: "visualstudiocode" },
];

const knowledge = [
  { name: "ES6", slug: "javascript" },
  { name: "Postman", slug: "postman" },
  { name: "SquareSpace", slug: "squarespace" },
  { name: "Scrum/Agile", slug: "scrumalliance" },
  { name: "Hasura", slug: "hasura" },
  { name: "Vercel", slug: "vercel" },
];

export default function SkillsMeta() {
  return (
    <div className={styles.skillsMeta}>
      <div className={styles.metaSection}>
        <h3 className={styles.metaTitle}>
          <svg className={styles.metaIcon} viewBox="0 0 24 24" aria-hidden="true">
            <defs>
              <linearGradient
                id="toolsIconGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#0891b2" />
                <stop offset="50%" stopColor="#14b8a6" />
                <stop offset="100%" stopColor="#6ee7b7" />
              </linearGradient>
            </defs>
            <path
              fill="url(#toolsIconGradient)"
              d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
            />
          </svg>
          Tools
        </h3>
        <ul className={styles.toolsList}>
          {tools.map((tool) => (
            <li key={tool.name} className={styles.metaItem}>
              <MetaIcon slug={tool.slug} className={styles.metaItemIcon} />
              <span>{tool.name}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.metaSection}>
        <h3 className={styles.metaTitle}>
          <svg className={styles.metaIcon} viewBox="0 0 24 24" aria-hidden="true">
            <defs>
              <linearGradient
                id="knowledgeIconGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#0891b2" />
                <stop offset="50%" stopColor="#14b8a6" />
                <stop offset="100%" stopColor="#6ee7b7" />
              </linearGradient>
            </defs>
            <path
              fill="url(#knowledgeIconGradient)"
              d="M12 2a7 7 0 0 0-4 12.9V18a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-3.1A7 7 0 0 0 12 2zm-2 14v1h4v-1h-4zm2-12a5 5 0 0 1 3.9 8.3l-.9 1.1a1 1 0 0 0-.2.6V16h-5v-1.9a1 1 0 0 0-.2-.6l-.9-1.1A5 5 0 0 1 12 4z"
            />
          </svg>
          Knowledge
        </h3>
        <ul className={styles.metaList}>
          {knowledge.map((item) => (
            <li key={item.name} className={styles.metaItem}>
              <MetaIcon slug={item.slug} className={styles.metaItemIcon} />
              <span>{item.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
