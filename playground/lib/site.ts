import config from "@/site.config.json";

export const SITE = config;

/** A file in the hub's GitHub repository. */
export const repoFileUrl = (hubPath: string) => `${SITE.repo}/blob/${SITE.branch}/${hubPath}`;
