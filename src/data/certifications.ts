export type CertificationStatus = "completed" | "in-preparation";

export interface Certification {
  name: string;
  code: string;
  issuer: string;
  status: CertificationStatus;
  /** Only entries with `visible: true` are shown on the site. */
  visible: boolean;
  year?: string;
  credentialUrl?: string;
  covers?: string[];
}

export const certifications: Certification[] = [
  {
    name: "Microsoft Azure Administrator Associate",
    code: "AZ-104",
    issuer: "Microsoft",
    status: "completed",
    visible: true,
    year: "2026",
    credentialUrl: "",
    covers: [
      "Manage Azure identities and governance",
      "Implement and manage storage",
      "Deploy and manage Azure compute resources",
      "Implement and manage virtual networking",
      "Monitor and maintain Azure resources",
    ],
  },
  {
    // Hidden until confirmed: set `visible: true` only if AZ-400 preparation is actually under way.
    name: "Microsoft DevOps Engineer Expert",
    code: "AZ-400",
    issuer: "Microsoft",
    status: "in-preparation",
    visible: false,
  },
];
