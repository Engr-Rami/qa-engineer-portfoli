import type { SiteContent } from "@/lib/types";

export type PackageCategory = "service" | "retainer" | "hire";

export interface ResolvedPackage {
  id: string;
  title: string;
  category: PackageCategory;
}

export function resolvePackage(
  content: SiteContent,
  packageId: string | undefined | null,
): ResolvedPackage | null {
  if (!packageId) return null;

  const service = content.services.packages.find((p) => p.id === packageId);
  if (service) {
    return { id: service.id, title: service.title, category: "service" };
  }

  const retainer = content.retainer.packages.find((p) => p.id === packageId);
  if (retainer) {
    return { id: retainer.id, title: retainer.title, category: "retainer" };
  }

  const hire = content.hireMe.options.find((p) => p.id === packageId);
  if (hire) {
    return { id: hire.id, title: hire.title, category: "hire" };
  }

  return null;
}
