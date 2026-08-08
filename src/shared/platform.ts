export const agents = [
  {
    id: "A1",
    key: "call_assist",
    name: "CALL-ASSIST",
    description: "Grounded operator answers",
    status: "Planned",
    color: "blue",
  },
  {
    id: "A2",
    key: "call_intel",
    name: "CALL-INTEL",
    description: "Calls, extraction and scoring",
    status: "Planned",
    color: "violet",
  },
  {
    id: "A3",
    key: "reactivate",
    name: "REACTIVATE",
    description: "Follow-up sequences",
    status: "Planned",
    color: "orange",
  },
  {
    id: "A4",
    key: "audience_sync",
    name: "AUDIENCE-SYNC",
    description: "Privacy-safe audience sync",
    status: "Planned",
    color: "green",
  },
  {
    id: "A5",
    key: "network_view",
    name: "NETWORK-VIEW",
    description: "Partner distribution and insight",
    status: "Planned",
    color: "pink",
  },
] as const;

export const setupSteps = [
  ["01", "Create the tenant data model", "Parent / child structure, configuration and agent entitlements."],
  ["02", "Add secure authentication", "Roles for platform admin, tenant admin, manager and reviewer."],
  ["03", "Build the provisioning flow", "Create tenants without workflow edits or database access."],
  ["04", "Connect catalog storage", "Upload documents and prepare them for A1 retrieval."],
] as const;

export type AgentKey = (typeof agents)[number]["key"];
