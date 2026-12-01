import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const projectPages = {
  "axiom-of-the-broken-sun": {
    number: "01",
    title: "Axiom of the Broken Sun",
    role: "Roles: game design, programming, and animation",
    date: "December 2025 to July 2026",
    image: "/axiom_of_the_broken_sun.png",
    intro: "Axiom of the Broken Sun is a 2D game that mixes platforming with turn-based combat. Players explore levels, face challenges, and use spells as part of the adventure.",
    built: [
      ["Core gameplay", "The main mechanics, level flow, and player actions are designed to feel clear and engaging."],
      ["Voice spells", "Players can use spoken commands to cast spells. The game listens for the command and turns it into an in-game action."],
      ["Responsive animation", "Character animations are tied to gameplay actions, so movement and spells give immediate visual feedback."],
    ],
    takeaway: "This project brought game design, programming, and animation together in one experience.",
  },
  "infection-invasion": {
    number: "02",
    title: "Infection Invasion",
    role: "Roles: game programming and quality assurance",
    date: "July 2024 to August 2024",
    image: "/infection_invasion.png",
    intro: "Infection Invasion is a 2D zombie-survival game. Players defend themselves through enemy waves while keeping track of health, score, and supplies.",
    built: [
      ["Survival gameplay", "The survival loop includes waves of enemies, projectile combat, weapon switching, ammo pickups, and barricade repair."],
      ["Clear player information", "A health and score display helps players understand what is happening while they play."],
      ["Extra systems", "The game saves high scores and includes day-night lighting, sound effects, and enemies that avoid obstacles."],
    ],
    takeaway: "The goal was to make a simple survival loop that stays easy to read even when the action gets busy.",
  },
  retrohopper: {
    number: "03",
    title: "RetroHopper",
    role: "Roles: game design, sound, animation, and quality assurance",
    date: "June 2023 to July 2023",
    image: "/retro_hopper.png",
    intro: "RetroHopper is a JavaScript endless runner that uses a webcam. Instead of pressing keys, players use their body movements to jump and crouch.",
    built: [
      ["Movement with a webcam", "MoveNet pose detection reads movement through the webcam and translates actions such as jumping and crouching into in-game actions."],
      ["Endless runner systems", "The main game loop uses collision detection and randomized obstacles to keep each run changing."],
      ["Sound and feedback", "Audio and animation effects help actions feel more satisfying and make the game easier to follow."],
    ],
    takeaway: "This project explored a playful way to connect real-world movement with a browser game.",
  },
} as const;

export function generateStaticParams() {
  return Object.keys(projectPages).map((slug) => ({ slug }));
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = projectPages[slug as keyof typeof projectPages];

  if (!project) notFound();

  return (
    <main className="project-page">
      <header className="topbar">
        <Link className="wordmark" href="/" aria-label="John Patrick Pineda home">JP<span>.</span></Link>
        <Link className="back-link" href="/#work">← Back</Link>
      </header>

      <section className="project-page-hero">
        <p className="eyebrow">Project {project.number} / {project.date}</p>
        <h1>{project.title}</h1>
        <p className="project-page-role">{project.role}</p>
        <div className="project-page-image"><Image src={project.image} alt={`${project.title} game screenshot`} fill priority sizes="(max-width: 900px) 100vw, 72vw" /></div>
      </section>

      <section className="project-detail-section project-overview">
        <p className="detail-label">Overview</p>
        <p>{project.intro}</p>
      </section>

      <section className="project-detail-section">
        <p className="detail-label">Key systems</p>
        <div className="detail-list">
          {project.built.map(([heading, description], index) => (
            <article key={heading}>
              <span>0{index + 1}</span>
              <h2>{heading}</h2>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="project-takeaway">
        <p className="detail-label">In short</p>
        <p>{project.takeaway}</p>
        <Link href="/#work">See all projects <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
