import Image from "next/image";
import Link from "next/link";

const projects = [
	{
		number: "01",
		slug: "axiom-of-the-broken-sun",
		image: "/axiom_of_the_broken_sun.png",
		title: "Axiom of the Broken Sun",
		role: "Game designer · Programmer · Animator",
		date: "Dec 2025 — Jul 2026",
		summary:
			"A 2D platformer and turn-based combat hybrid built around core mechanics, level design, and gameplay systems that give players clear, responsive feedback.",
		details: [
			"Voice recognition for spoken spell-casting commands",
			"Animation systems connected directly to gameplay actions",
		],
		tint: "project-sun",
	},
	{
		number: "02",
		slug: "infection-invasion",
		image: "/infection_invasion.png",
		title: "Infection Invasion",
		role: "Game programmer · QA tester",
		date: "Jul 2024 — Aug 2024",
		summary:
			"A 2D top-down zombie survival game with wave-based enemy spawning, projectile combat, barricade repair, and a live health and score HUD.",
		details: [
			"Three enemy types, weapon switching, and ammo pickups",
			"Persistent high scores, day-night lighting, and obstacle avoidance",
		],
		tint: "project-infection",
	},
	{
		number: "03",
		slug: "retrohopper",
		image: "/retro_hopper.png",
		title: "RetroHopper",
		role: "Game designer · Sound engineer · Animator · QA tester",
		date: "Jun 2023 — Jul 2023",
		summary:
			"An interactive JavaScript endless runner controlled through MoveNet computer-vision pose detection and webcam input.",
		details: [
			"Jumping and crouching in real life controls player movement",
			"Real-time loops, collision detection, randomized obstacles, audio, and animation",
		],
		tint: "project-retro",
	},
];

const skillGroups = [
	["Languages", "TypeScript", "JavaScript", "C#"],
	["Backend", "Node.js", "Express.js", "Next.js", "NestJS"],
	["Data", "PostgreSQL", "Supabase", "Database management"],
	["Game engines", "Unity", "Godot", "2D gameplay animation"],
];

export default function Home() {
	return (
		<main>
			<header className="topbar">
				<a
					className="wordmark"
					href="#top"
					aria-label="John Patrick Pineda home"
				>
					JP<span>.</span>
				</a>
				<nav aria-label="Primary navigation">
					<a href="#work">Work</a>
					<a href="#about">About</a>
					<a href="#contact">Contact</a>
				</nav>
			</header>

			<section className="hero" id="top">
				<p className="eyebrow">Portfolio · 2026</p>
				<h1>
					Building worlds
					<br />
					<span>and the systems</span>
					<br />
					behind them.
				</h1>
				<div className="hero-footer">
					<p>
						John Patrick Pineda is a game designer, programmer, and backend
						developer from Iloilo, Philippines.
					</p>
					<a className="text-link" href="#work">
						See selected work <span aria-hidden="true">↘</span>
					</a>
				</div>
				<div className="hero-portrait">
					<Image
						src="/pat1.png"
						alt="John Patrick Pineda"
						fill
						priority
						sizes="(max-width: 760px) 270px, 40vw"
					/>
				</div>
			</section>

			<section className="section about-section" id="about">
				<div className="section-label">01 / About me</div>
				<div className="about-copy">
					<h2>Practical software, memorable play.</h2>
					<p>
						I work across backend development and game creation. My focus is on
						useful software for everyday needs and games with distinctive
						mechanics that invite people to keep exploring.
					</p>
					<p>
						From API integration and database management to gameplay programming
						and animation, I enjoy making the moving parts feel intentional.
					</p>
				</div>
			</section>

			<section className="section skills-section" id="skills">
				<div className="section-label">02 / Skills</div>
				<div className="skills-grid">
					{skillGroups.map(([heading, ...skills], index) => (
						<article className="skill-group" key={heading}>
							<span>0{index + 1}</span>
							<h3>{heading}</h3>
							<ul>
								{skills.map((skill) => (
									<li key={skill}>{skill}</li>
								))}
							</ul>
						</article>
					))}
				</div>
			</section>

			<section className="section work-section" id="work">
				<div className="work-heading">
					<div className="section-label">03 / Featured projects</div>
					<p>
						Selected experiments in interaction, gameplay, and technical craft.
					</p>
				</div>
				<div className="project-list">
					{projects.map((project) => (
						<article className={`project ${project.tint}`} key={project.title}>
							<div className="project-art">
								<span className="project-index">{project.number}</span>
								<Image
									src={project.image}
									alt={`${project.title} game screenshot`}
									fill
									sizes="(max-width: 760px) 100vw, 42vw"
								/>
							</div>
							<div className="project-content">
								<div className="project-meta">
									<span>{project.role}</span>
									<span>{project.date}</span>
								</div>
								<h3>{project.title}</h3>
								<p>{project.summary}</p>
								<ul>
									{project.details.map((detail) => (
										<li key={detail}>{detail}</li>
									))}
								</ul>
								<Link
									className="project-link"
									href={`/projects/${project.slug}`}
								>
									Click to learn more <span aria-hidden="true">↗</span>
								</Link>
							</div>
						</article>
					))}
				</div>
			</section>

			<section className="section experience-section" id="experience">
				<div className="section-label">04 / Experience</div>
				<div>
					<div className="experience-intro">
						<h2>Designing, programming, testing, and tuning.</h2>
						<p>
							Project work has placed me in hands-on roles across game design,
							programming, animation, sound, and quality assurance.
						</p>
					</div>
					<div className="role-list">
						<div>
							<span>2025—2026</span>
							<strong>Axiom of the Broken Sun</strong>
							<p>Game designer / Programmer / Animator</p>
						</div>
						<div>
							<span>2024</span>
							<strong>Infection Invasion</strong>
							<p>Game programmer / QA tester</p>
						</div>
						<div>
							<span>2023</span>
							<strong>RetroHopper</strong>
							<p>Game designer / Sound engineer / Animator / QA tester</p>
						</div>
					</div>
				</div>
			</section>

			<section className="section education-section" id="education">
				<div className="section-label">05 / Education</div>
				<div className="education-card">
					<Image className="university-seal" src="/central-philippine-university-seal.png" alt="Central Philippine University seal" width={220} height={220} />
					<div>
						<span>2021—2026</span>
						<h2>Central Philippine University</h2>
						<p>Bachelor of Science in Software Engineering</p>
					</div>
				</div>
			</section>

			<footer className="contact" id="contact">
				<div>
					<p className="eyebrow">06 / Contact</p>
					<h2>
						Have a project
						<br />
						in mind?
					</h2>
				</div>
				<div className="contact-actions">
					<a
						className="email-link"
						href="mailto:johnpatrickpineda360@gmail.com"
					>
						johnpatrickpineda360@gmail.com <span>↗</span>
					</a>
					<p>
						Aquino Nobleza East, Janiuay, Iloilo
						<br />
						0951 990 3342
					</p>
				</div>
				<div className="footer-bottom">
					<span>© 2026 John Patrick Pineda</span>
					<a href="#top">Back to top ↑</a>
				</div>
			</footer>
		</main>
	);
}
