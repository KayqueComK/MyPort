import { useQuery } from "@tanstack/react-query";
import type { ContributionDay } from "@/components/ui/contribution-skyline";

interface ContributionsApiResponse {
  contributions?: Array<{ date?: unknown; count?: unknown }>;
}

/** Busca as contribuições do último ano. Devolve `undefined` se a API não trouxer dados válidos. */
async function fetchGitHubContributions(
  username: string,
  signal: AbortSignal
): Promise<ContributionDay[] | undefined> {
  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
    { signal }
  );
  if (!res.ok) throw new Error(`GitHub contributions: HTTP ${res.status}`);

  const json = (await res.json()) as ContributionsApiResponse;
  if (!Array.isArray(json.contributions)) return undefined;

  const days: ContributionDay[] = [];
  for (const item of json.contributions) {
    if (
      typeof item?.date === "string" &&
      typeof item?.count === "number" &&
      Number.isFinite(item.count)
    ) {
      days.push({ date: item.date, count: item.count });
    }
  }
  return days.length > 0 ? days : undefined;
}

export function useGitHubContributions(username: string) {
  return useQuery({
    queryKey: ["github-contributions", username],
    queryFn: ({ signal }) => fetchGitHubContributions(username, signal),
  });
}
