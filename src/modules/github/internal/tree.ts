import { Octokit } from "@octokit/rest";
import type { GitHubTree } from "@/shared/types/github";

export async function fetchRepoTree(
  octokit: Octokit,
  owner: string,
  repo: string,
  branch: string
): Promise<GitHubTree> {
  const { data } = await octokit.rest.git.getTree({
    owner,
    repo,
    tree_sha: branch,
    recursive: "1",
  });

  return {
    sha: data.sha,
    tree: (data.tree ?? []).map((item) => ({
      path: item.path ?? "",
      mode: item.mode ?? "",
      type: (item.type ?? "blob") as "blob" | "tree",
      sha: item.sha ?? "",
      size: item.size,
    })),
    truncated: data.truncated ?? false,
  };
}
