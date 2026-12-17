// Values for the `data-morph` attribute. Elements with the same value on two
// pages glide into each other (see components/PageTransitions). Each value must
// be unique within a page.
export const morphKey = {
    banner: (company: string) => `banner-${company}`,
    logo: (company: string) => `logo-${company}`,
    company: (company: string) => `company-${company}`,
    role: (company: string, role: string) => `role-${company}-${role}`,
    project: (id: string) => `project-${id}`,
};
