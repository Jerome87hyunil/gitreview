"use client";

import type { GitHubRepo } from "@/shared/types/github";
import { RepoCard } from "./RepoCard";
import { MESSAGES } from "@/shared/constants/messages";

interface RepoListProps {
  repos: GitHubRepo[];
  selectedRepo: GitHubRepo | null;
  onRepoSelect: (repo: GitHubRepo) => void;
}

export function RepoList({ repos, selectedRepo, onRepoSelect }: RepoListProps) {
  if (repos.length === 0) {
    return <p className="text-sm text-gray-500 text-center py-4">{MESSAGES.REPO.NO_REPOS}</p>;
  }

  return (
    <div className="space-y-2 max-h-96 overflow-y-auto">
      {repos.map((repo) => (
        <RepoCard
          key={repo.id}
          repo={repo}
          isSelected={selectedRepo?.id === repo.id}
          onSelect={onRepoSelect}
        />
      ))}
    </div>
  );
}
