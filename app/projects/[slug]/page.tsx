import EventSnapGallery from "@/app/components/event-snap-gallery";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projectDetailStyles as s } from "@/public/dummyStyles";
import { getProjectBySlug, getAllProjectSlugs } from "@/app/lib/projects-data";
import {
  ArrowLeft,
  ExternalLink,
  // GitHub,
  // Youtube,
  Package,
} from "lucide-react";
import { BackgroundBeams } from "@/app/components/ui/background-beams";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}
export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  return (
    <div className={s.pageContainer}>
      <div className={s.innerContainer}>
        <Link href="/projects" className={s.backButton}>
          <ArrowLeft className={s.backIcon} />
          Back
        </Link>

        <div className={s.projectHeader}>
          <div className={s.headerFlex}>
            <div className={s.headerLeft}>
              <div className={s.titleContainer}>
                <h1 className={s.projectTitle}>{project.title}</h1>

                <span
                  className={`${s.statusBadge} ${
                    project.status === "active"
                      ? s.statusActive
                      : s.statusInactive
                  }`}
                >
                  {project.status}
                </span>
              </div>
              <p className={s.projectDescription}>{project.description}</p>
              <div className={s.tagsContainer}>
                {project.tags.map((tag) => (
                  <span key={tag} className={s.tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className={s.actionButtonsContainer}>
              {project.links.visit && (
                <Link
                  href={project.links.visit}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={s.visitButton}
                >
                  <ExternalLink className={s.backButton} />
                  Visit Live
                </Link>
              )}
{/* 
              {project.links.howIBuilt && (
                <Link
                  href={project.links.howIBuilt}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={s.visitButton}
                >
                  <ExternalLink className={s.backButton} />
                  How I Built It
                </Link>
              )} */}
            </div>
          </div>
        </div>
        {/* Detail page image — uses images[0] if set, otherwise falls back to project.image */}
        <div className={s.imageContainer}>
          <img
            src={project.images?.[0] ?? project.image}
            alt={project.title}
            className={s.projectImage}
          />
        </div>

        {slug === "event-snap" && project.images && project.images.length > 2 ? (
          <EventSnapGallery images={project.images.slice(1)} />
        ) : project.images && project.images.length > 1 && (
          <section aria-labelledby="project-screenshots" className="mb-10">
            <h2 id="project-screenshots" className={s.sectionTitle}>Screenshots</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {project.images.slice(1).map((src) => {
                const name = src.split("/").pop()?.replace(/\.[^.]+$/, "").replaceAll("-", " ");
                return (
                  <a key={src} href={src} target="_blank" rel="noreferrer" className="overflow-hidden rounded-xl border border-zinc-800">
                    <img src={src} alt={`${project.title} — ${name}`} width={2560} height={1440} loading="lazy" className="h-auto w-full" />
                  </a>
                );
              })}
            </div>
          </section>
        )}

        <div className={s.gridContainer}>
          <div className={s.mainContent}>
            <section>
              <h2 className={s.sectionTitle}>Project Details</h2>
              <div className={s.prose}>
                <p className={s.proseText}>{project.detailedDescription}</p>
              </div>
            </section>

            <section>
              <h2 className={s.sectionTitle}>Learing Outcomes</h2>
              <div className={s.learningOutcomesGrid}>
                {project.learningOutcomes.map((outcome, index) => (
                  <div key={index} className={s.learningOutcomeCard}>
                    <div className={s.learningOutcomeNumber}>
                      <span className={s.learningOutcomeNumberText}>
                        {index + 1}
                      </span>
                    </div>

                    <span className={s.learningOutcomeText}>{outcome}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className={s.sidebar}>
            <section>
              <h3 className={s.sidebarSectionTitle}>Tech Stack</h3>
              <div className={s.techStackContainer}>
                {project.techStack.map((tech) => (
                  <span key={tech} className={s.techStackItem}>
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h3 className={s.sidebarSectionTitle}>Project Link</h3>
              <div className={s.linksContainer}>
                {project.links.visit && (
                  <a
                    href={project.links.visit}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={s.linkCard}
                  >
                    <ExternalLink className={s.linkIcon} />
                    <span className={s.linkText}>Demo Live</span>
                  </a>
                )}

                {project.links.pypi && (
                  <a
                    href={project.links.pypi}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={s.linkCard}
                  >
                    <Package className={s.linkIcon} />
                    <span className={s.linkText}>Pypi Package</span>
                  </a>
                )}


                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={s.linkCard}
                  >
                    <ExternalLink className={s.linkIcon} />
                    <span className={s.linkText}>View Source</span>
                  </a>
                )}

              </div>
            </section>

            <section className={s.sidebarSection}>
              <h3 className={s.sidebarSectionTitle}>Project Info</h3>
              <div className={s.projectInfoContainer}>
                <div>
                  <p className={s.projectInfoLabel}>Author</p>
                  <div className={s.authorContainer}>
                    <img
                      src={project.authorAvatar}
                      alt={project.author}
                      className={s.authorAvatar}
                    ></img>

                    <p className={s.authorName}>{project.author}</p>
                  </div>
                </div>

                <div>
                  <p className={s.projectInfoLabel}>Status</p>

                  <p className={s.projectInfoText}>{project.status}</p>
                </div>
                <div>
                  <p className={s.projectInfoLabel}>Category</p>

                  <p className={s.projectInfoText}>{project.tags[0]}</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
      <BackgroundBeams />
    </div>
  );
}
export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} | My Projects`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [
        {
          url: project.image,
          alt: project.title,
        },
      ],
    },
  };
}
