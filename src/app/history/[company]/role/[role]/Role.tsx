import Image from 'next/image';
import Link from 'next/link';
import { Typography } from '@mui/material';
import { OpenInNew } from '@mui/icons-material';

import Banner from '@/components/Banner';
import BreadCrumbs from '@/components/Breadcrumbs';
import Chips from '@/components/Chips';
import { WorkHistoryItem, WorkHistoryProject } from '@/types/types';
import ui from '@/styles/ui.module.scss';
import styles from './styles.module.scss';

function List({ items }: { items: string[] }) {
    return <ul className={ui.list}>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

// Each project reads as a short case study: overview, my work, results
function CaseStudy({ project }: { project: WorkHistoryProject }) {
    const { id, name, summary, tileImg, contributions = [], detailedContributions = [], outcomes = [], tools, languages, links = [], logoTile } = project;
    const hasWork = contributions.length > 0 || detailedContributions.length > 0;

    return (
        <article id={id} className={`${ui.card} ${styles.caseStudy}`} data-reveal>
            <header className={styles.intro}>
                <div>
                    <h3 className={ui.cardTitle}>{name}</h3>
                    <p className={ui.body}>{summary}</p>
                    <Chips items={Array.from(new Set([...languages, ...tools]))} />
                </div>
                <div className={styles.media} data-morph={`project-${id}`}>
                    <Image src={tileImg} alt={`${name} preview`} fill sizes="(max-width: 800px) 100vw, 420px" className={logoTile ? ui.logo : undefined} />
                </div>
            </header>

            {hasWork && (
                <div className={styles.block}>
                    <p className={ui.eyebrow}>My work</p>
                    {!!contributions.length && <List items={contributions} />}
                    {detailedContributions.map((item) => (
                        <details key={item.title} className={styles.detail}>
                            <summary>{item.title}</summary>
                            <p className={ui.body}>{item.summary}</p>
                        </details>
                    ))}
                </div>
            )}

            {!!outcomes.length && (
                <div className={styles.block}>
                    <p className={ui.eyebrow}>Results</p>
                    <List items={outcomes} />
                </div>
            )}

            {!!links.length && (
                <div className={ui.actions}>
                    {links.map((link) => (
                        <a key={link.id} className={ui.button} href={link.link} target="_blank" rel="noopener noreferrer" title={link.summary}>
                            {link.linkText || link.title} <OpenInNew />
                        </a>
                    ))}
                </div>
            )}
        </article>
    );
}

export default function Role({ company, role }: { company: WorkHistoryItem, role: WorkHistoryItem['roles'][number] }) {
    const { images } = company;

    return (
        <>
            <BreadCrumbs breadcrumbs={[
                <Link key="1" href={`/history#${company.urlPath}`}>Experience</Link>,
                <Link key="2" href={`/history/${company.urlPath}`}>{company.name}</Link>,
                <Typography key="3" component="span">{role.name}</Typography>,
            ]} />
            <Banner
                title={role.name}
                tile={company.logo}
                logoMorph={`logo-${company.urlPath}`}
                morph={`banner-${company.urlPath}`}
                titleMorph={`role-${company.urlPath}-${role.urlPath}`}
                image={images.largeBackground}
                positionX={images.largePositionFocus}
                logo={images.largeLogo}
                details={[company.name, company.location, role.dates]}
            />
            <main className={ui.page}>
                <h2 className={ui.sectionTitle} data-reveal>Responsibilities</h2>
                <div className={ui.card} data-reveal>
                    <List items={role.resumeTasks} />
                </div>

                <section className={ui.section}>
                    <h2 className={ui.sectionTitle} data-reveal>Projects</h2>
                    <div className={styles.projects}>
                        {role.projects.map((project) => <CaseStudy key={project.id} project={project} />)}
                    </div>
                </section>
            </main>
        </>
    );
}
