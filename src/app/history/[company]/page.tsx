import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next/types";
import { Typography } from "@mui/material";

import Banner from "@/components/Banner";
import BreadCrumbs from "@/components/Breadcrumbs";
import Chips from "@/components/Chips";
import RoleCard from "@/components/RoleCard";
import { workHistoryData } from "@/utils/workHistory";
import ui from "@/styles/ui.module.scss";
import styles from "./styles.module.scss";

function Company({ params }) {
    const company = workHistoryData.find(comp => comp.urlPath === params.company);
    if (!company) notFound();

    const { images, awards } = company;

    return (
        <>
            <BreadCrumbs breadcrumbs={[
                <Link key="1" href={`/history#${company.urlPath}`}>Experience</Link>,
                <Typography key="2" component="span">{company.name}</Typography>,
            ]} />
            <Banner
                title={company.name}
                tile={company.logo}
                logoMorph={`logo-${company.urlPath}`}
                morph={`banner-${company.urlPath}`}
                titleMorph={`company-${company.urlPath}`}
                image={images.largeBackground}
                positionX={images.largePositionFocus}
                logo={images.largeLogo}
                details={[company.location, company.dates]}
            />
            <main className={ui.page}>
                <section data-reveal>
                    <h2 className={ui.sectionTitle}>About the company</h2>
                    <p className={ui.lead}>{company.summary}</p>
                </section>

                <section className={ui.section}>
                    <h2 className={ui.sectionTitle} data-reveal>My roles</h2>
                    <ol className={styles.timeline}>
                        {company.roles.map(role => (
                            <li key={role.urlPath} className={role.dates.includes('Current') ? styles.current : undefined} data-reveal>
                                <RoleCard companyPath={company.urlPath} role={role} />
                            </li>
                        ))}
                    </ol>
                </section>

                {!!awards?.length && (
                    <section className={ui.section}>
                        <h2 className={ui.sectionTitle} data-reveal>Awards</h2>
                        <div className={ui.grid}>
                            {awards.map(award => (
                                <div key={award.name} className={ui.card} data-reveal>
                                    <h3 className={ui.cardTitle}>{award.name}</h3>
                                    <p className={ui.body}>{award.summary}</p>
                                    <Chips items={award.yearsAwarded} variant="year" />
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </main>
        </>
    );
}

export default Company;

export async function generateMetadata({ params }): Promise<Metadata> {
    const company = workHistoryData.find((comp) => comp.urlPath === params.company);
    if (company) {
        return {
            title: `${company.name} - Work History`,
            description: company.summary,
        };
    }
    return {
        title: 'Work History Company',
        description: 'Work history company information for Deuvarney\'s portfolio.',
    };
}
