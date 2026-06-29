import { getOrderedProjects, type Project } from "../data/projects";
import styles from "../page.module.css";

type ProjectsSectionProps = {
  projects: Project[];
};

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  const orderedProjects = getOrderedProjects(projects);

  return (
    <div className={styles.projectsLayout}>
      <div className={styles.projectsMain}>
        <div className={styles.projectList}>
          {orderedProjects.map((project) => (
            <div key={project.id} id={project.id} className={styles.projectCardWrap}>
              <a href={project.href ?? "#"} className={styles.projectCard}>
                <div className={styles.projectHeader}>
                  <h4 className={styles.projectTitle}>{project.title}</h4>
                  <time className={styles.projectDate} dateTime={project.date}>
                    {project.date}
                  </time>
                </div>
                <p className={styles.projectDescription}>{project.description}</p>
                {(project.tags.length > 0 || (project.secondaryTags?.length ?? 0) > 0) && (
                  <div className={styles.projectTagsGroup}>
                    {project.tags.length > 0 && (
                      <ul className={styles.projectTags}>
                        {project.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    )}
                    {(project.secondaryTags?.length ?? 0) > 0 && (
                      <ul className={`${styles.projectTags} ${styles.projectTagsSecondary}`}>
                        {project.secondaryTags!.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </a>
            </div>
          ))}
        </div>
      </div>

      <aside className={styles.projectsAside}>
        <nav className={styles.projectNavBox} aria-label="Project navigation">
          <div className={styles.projectNavInner}>
            <ul className={styles.projectNavList}>
              {orderedProjects.map((project) => (
                <li key={project.id}>
                  <a href={`#${project.id}`} className={styles.projectNavLink}>
                    {project.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </aside>
    </div>
  );
}
