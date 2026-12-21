import { notFound } from "next/navigation";
import { Metadata } from "next/types";

import { describe } from "@/utils/site";
import { findCompany, findRole } from "@/utils/workHistory";
import Role from './Role';

type Props = { params: { company: string, role: string } };

function Page({ params }: Props) {
  const company = findCompany(params.company);
  const role = findRole(params.company, params.role);

  if (!company || !role) notFound();

  return <Role role={role} company={company} />;
}

export default Page;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const company = findCompany(params.company);
  const role = findRole(params.company, params.role);

  if (company && role) {
    return {
      title: `${role.name} at ${company.name}`,
      description: describe(role.summary || `${role.name} at ${company.name}, ${role.dates}.`),
      alternates: { canonical: `/history/${company.urlPath}/role/${role.urlPath}` },
    };
  }

  return {
    title: 'Work History Role',
    description: 'Work history information for Deuvarney\'s portfolio.',
  };
}
