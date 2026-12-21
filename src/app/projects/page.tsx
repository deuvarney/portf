import type { Metadata } from 'next';
import Image from 'next/image';
import { GitHub, OpenInNew } from '@mui/icons-material';

import Chips from '@/components/Chips';
import { asset } from '@/utils/asset';
import { PersonalProject, personalProjectsData } from '@/utils/personalProjects';
import ProjectDetails from './ProjectDetails';
import ui from '@/styles/ui.module.scss';
import styles from './styles.module.scss';

function ProjectCard({ project }: { project: PersonalProject }) {
	const { name, description, fullSummary, tools, upcommingChanges = [], githubLink, externalLink, imageLink, featured } = project;

	return (
		<article className={`${ui.card} ${styles.card} ${featured ? styles.featured : ''}`} data-reveal>
			<div className={styles.media}>
				<Image src={asset(imageLink)} alt={`${name} preview`} fill unoptimized />
			</div>
			<div className={styles.content}>
				{featured && <p className={ui.eyebrow}>Featured</p>}
				<h2 className={ui.cardTitle}>{name}</h2>
				<p className={ui.body}>{description}</p>
				<Chips items={tools.slice(0, 4)} />
				<div className={ui.actions}>
					{externalLink && (
						<a className={ui.buttonPrimary} href={externalLink} target="_blank" rel="noopener noreferrer"><OpenInNew /> Try it <span className={ui.srOnly}> (opens in a new tab)</span></a>
					)}
					<a className={ui.button} href={githubLink} target="_blank" rel="noopener noreferrer"><GitHub /> Code <span className={ui.srOnly}> (opens in a new tab)</span></a>
				</div>
				<ProjectDetails>
					<p className={ui.body}>{fullSummary}</p>
					<h3>Tools &amp; Technologies</h3>
					<Chips items={tools} />
					{!!upcommingChanges.length && (
						<>
							<h3>Upcoming Changes</h3>
							<ul className={ui.list}>{upcommingChanges.map((change) => <li key={change}>{change}</li>)}</ul>
						</>
					)}
				</ProjectDetails>
			</div>
		</article>
	);
}

export default function Page() {
	const ordered = [...personalProjectsData].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));

	return (
		<main id="main" className={ui.page}>
			<h1 className={ui.pageTitle} data-enter="1">Personal Projects</h1>
			<p className={ui.lead} data-enter="2">Things I build outside of work, from full-stack apps to arcade classics.</p>
			<div className={`${ui.grid} ${ui.section}`}>
				{ordered.map((project) => <ProjectCard key={project.name} project={project} />)}
			</div>
		</main>
	);
}

export const metadata: Metadata = {
	title: 'Personal Projects',
	description: 'Things Deuvarney builds outside of work, from full-stack apps to arcade classics, each with a live demo and the code.',
	alternates: { canonical: '/projects' },
};
