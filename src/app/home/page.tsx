import type { Metadata } from 'next'
import Image from 'next/image';
import Link from 'next/link';

import Chips from '@/components/Chips';
import { CardBody, CardContainer } from '@/components/ui/3d-card-efffect';
import { FlipWords } from '@/components/ui/flip-words';
import { shuffleArray } from '@/utils/dataStrucUtils';
import { morphKey } from '@/utils/morph';
import { workHistoryData } from '@/utils/workHistory';
import ui from '@/styles/ui.module.scss';
import Sky from './sky/Sky';
import SceneLoader from './scenes/SceneLoader';
import styles from './styles.module.scss';

const stack = ['TypeScript', 'React', 'Electron', 'Next.js', 'Node.js', 'Python', 'Java'];
const featuredIds = ['mda', 'mai', 'pendo'];

const attributes = [
    "Innovative", "Analytical", "Methodical", "Versatile", "Efficient",
    "Scalable", "Robust", "Optimized", "Strategic", "Creative",
    "Logical", "Adaptable", "Resourceful", "Intuitive", "Persistent",
    "Thorough", "Collaborative", "Meticulous", "Proactive", "Reliable",
    "Dedicated", "Focused", "Agile", "Disciplined", "Driven"
];

// Puts the name back in the rotation after every few words, with one more dot each time
function addTextToEveryNth(words: string[], name: string, count: number) {
    const result: string[] = [name];
    let dots = 1;

    words.forEach((word, i) => {
        result.push(word);
        if ((i + 1) % count === 0) {
            result.push(name + '.'.repeat(dots));
            dots += 1;
        }
    });

    return result;
}

function getFeaturedWork() {
    return featuredIds.flatMap((id) => {
        for (const company of workHistoryData) {
            for (const role of company.roles) {
                const project = role.projects.find((item) => item.id === id);
                if (project) {
                    return [{ company, project, url: `/history/${company.urlPath}/role/${role.urlPath}#${id}` }];
                }
            }
        }
        return [];
    });
}

export default function Home() {
    const current = workHistoryData[0];
    const flipWords = addTextToEveryNth(shuffleArray([...attributes]), 'Deuvarney', 5);

    return (
        <main>
            <section className={styles.hero}>
                <Sky />
                <SceneLoader />
                <div className={styles.heroInner}>
                    <div>
                        <p className={ui.eyebrow} data-enter="1">{current.roles[0].name} · {current.name}</p>
                        <h1 className={styles.name} data-enter="2" aria-label="Hi there, I am Deuvarney">
                            <span aria-hidden="true">Hi There, I am</span>
                            <span className={styles.words} aria-hidden="true">
                                <FlipWords words={flipWords} />
                            </span>
                        </h1>
                        <p className={styles.intro} data-enter="3">
                            I design and build scalable web and desktop applications, lead architecture across teams and mentor engineers.
                        </p>
                        <div className={ui.actions} data-enter="4">
                            <Link href="/history" className={ui.buttonPrimary}>View my work</Link>
                            <Link href="/contact" className={ui.button}>Get in touch</Link>
                        </div>
                        <div data-enter="5">
                            <Chips items={stack} />
                        </div>
                    </div>
                    <CardContainer rotationStrength={10} containerClassName={styles.avatarContainer}>
                        <CardBody className={styles.avatarBody}>
                            <Image data-enter="3" className={styles.avatar} src="/avatarPic1.jpeg" alt="Illustrated portrait of Deuvarney" width={512} height={512} priority />
                        </CardBody>
                    </CardContainer>
                </div>
            </section>

            <section className={`${ui.page} ${styles.featured}`}>
                <h2 className={ui.sectionTitle} data-reveal>Featured work</h2>
                <div className={ui.grid}>
                    {getFeaturedWork().map(({ company, project, url }) => (
                        <Link key={project.id} href={url} className={ui.cardLink} data-reveal>
                            <div className={styles.tile} data-morph={morphKey.project(project.id)}>
                                <Image src={project.tileImg} alt="" fill sizes="(max-width: 700px) 100vw, 370px" className={project.logoTile ? ui.logo : undefined} />
                            </div>
                            <p className={ui.eyebrow}>{company.name}</p>
                            <h3 className={ui.cardTitle}>{project.name}</h3>
                            <p className={`${ui.body} ${styles.clamp}`}>{project.summary}</p>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    );
}

export const metadata: Metadata = {
    title: 'Home',
    description: 'Homepage for Deuvarney\'s portfolio.',
}
