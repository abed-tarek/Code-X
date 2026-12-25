import { historyOf, type Commit } from './repo';

export interface Row {
  commit: Commit;
  /** The column it stands in, from 0. */
  lane: number;
}

/** Commits from new to old, each in the column of its branch. The first name gets the first column. */
export function drawHistory(commits: Record<string, Commit>, tips: (string | null | undefined)[]): Row[] {
  const lanes = new Map<string, number>();
  let free = 0;
  const claim = (id: string | null | undefined) => {
    let next = id ?? undefined;
    if (!next || !commits[next] || lanes.has(next)) return;
    for (; next && commits[next] && !lanes.has(next); [next] = commits[next].parents) lanes.set(next, free);
    free += 1;
  };
  tips.forEach(claim);
  // Older commits first, so that nothing stands above its children.
  const seen = new Map<string, Commit>();
  for (const tip of tips) for (const commit of historyOf(commits, tip).reverse()) seen.set(commit.id, commit);
  const list = [...seen.values()].reverse();
  // Branches that were merged and deleted still have their own line.
  for (const { parents } of list) parents.slice(1).forEach(claim);
  return list.map((commit) => ({ commit, lane: lanes.get(commit.id)! }));
}
