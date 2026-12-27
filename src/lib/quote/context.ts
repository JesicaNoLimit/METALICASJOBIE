export type QuoteContextService = { serviceId: string; published: boolean };
export type QuoteContextProject = {
  projectId: string;
  serviceId: string;
  published: boolean;
};

/** Resolve only published IDs and matching service/project relationships. */
export function resolveQuoteContext(
  params: URLSearchParams,
  services: readonly QuoteContextService[],
  projects: readonly QuoteContextProject[],
): { serviceId?: string; projectId?: string } {
  const serviceParam = readConsistentPair(params, 'serviceId', 'service');
  const projectParam = readConsistentPair(params, 'projectId', 'project');
  if (serviceParam.conflict || projectParam.conflict) return {};
  const serviceId = serviceParam.value;
  const projectId = projectParam.value;
  if (projectId) {
    const project = projects.find(
      (candidate) => candidate.published && candidate.projectId === projectId,
    );
    if (
      project &&
      serviceId === project.serviceId &&
      services.some(
        (service) =>
          service.published && service.serviceId === project.serviceId,
      )
    ) {
      return { projectId: project.projectId, serviceId: project.serviceId };
    }
    return {};
  }
  if (
    serviceId &&
    services.some(
      (service) => service.published && service.serviceId === serviceId,
    )
  ) {
    return { serviceId };
  }
  return {};
}

function readConsistentPair(
  params: URLSearchParams,
  currentKey: string,
  legacyKey: string,
): { value: string | undefined; conflict: boolean } {
  const current = params.get(currentKey);
  const legacy = params.get(legacyKey);
  return {
    value: current ?? legacy ?? undefined,
    conflict: Boolean(current && legacy && current !== legacy),
  };
}
