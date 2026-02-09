import { Octokit } from "@octokit/rest";
import type { GitHubRepo } from "@/shared/types/github";

export interface RepoFetchOptions {
  page?: number;
  perPage?: number;
  sort?: "updated" | "created" | "pushed" | "full_name";
}

export async function fetchUserRepos(
  octokit: Octokit,
  options: RepoFetchOptions = {}
): Promise<GitHubRepo[]> {
  const { page = 1, perPage = 100, sort = "updated" } = options;

  const { data } = await octokit.rest.repos.listForAuthenticatedUser({
    page,
    per_page: perPage,
    sort,
    direction: "desc",
  });

  return data.map((repo) => ({
    id: repo.id,
    name: repo.name,
    fullName: repo.full_name,
    description: repo.description,
    language: repo.language,
    isPrivate: repo.private,
    updatedAt: repo.updated_at ?? "",
    htmlUrl: repo.html_url,
    defaultBranch: repo.default_branch,
  }));
}
