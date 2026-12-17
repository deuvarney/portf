

import { workHistoryData } from "@/utils/workHistory";
import Role from './Role';
import { notFound } from "next/navigation";
import { Metadata } from "next/types";

function Page({ params }) {
    const company = workHistoryData.find((comp) => comp.urlPath === params.company);
    const role = company?.roles.find((item) => item.urlPath === params.role);

    if (!company || !role) notFound();

    return (<Role role={role} company={company} />)
}

export default Page;

// export const metadata: Metadata = {
//   title: 'Work History Role',
//   description: 'Work history information for Deuvarney\'s portfolio.',
// }

export async function generateMetadata({ params }): Promise<Metadata> {
  const company = workHistoryData.find((comp) => comp.urlPath === params.company);
  const role = company?.roles.find((role) => role.urlPath === params.role);
  
  if (company && role) {
    return {
      title: `${company.name} - ${role.name} Role`,
      description: role.summary || 'Role details for Deuvarney\'s portfolio.',
    };
  }
  
  return {
    title: 'Work History Role',
    description: 'Work history information for Deuvarney\'s portfolio.',
  };
}

