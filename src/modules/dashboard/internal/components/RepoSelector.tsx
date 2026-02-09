"use client";

import type { GitHubRepo } from "@/shared/types/github";
import { useRepos } from "../hooks/useRepos";
import { RepoSearchInput } from "./RepoSearchInput";
import { RepoList } from "./RepoList";
import { Spinner } from "@/shared/ui/Spinner";
import { ErrorMessage } from "@/shared/ui/ErrorMessage";
import { MESSAGES } from "@/shared/constants/messages";

interface RepoSelectorProps {
  onRepoSelect: (repo: GitHubRepo) => void;
  selectedRepo: GitHubRepo | null;
}

export function RepoSelector({ onRepoSelect, selectedRepo }: RepoSelectorProps) {
  const { filteredRepos, isLoading, error, searchQuery, setSearchQuery } = useRepos();

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-900">{MESSAGES.REPO.SELECT_PROMPT}</h2>
      <RepoSearchInput value={searchQuery} onChange={setSearchQuery} />
      {isLoading && (
        <div className="flex items-center justify-center py-8">
          <Spinner />
          <span className="ml-2 text-sm text-gray-500">{MESSAGES.REPO.LOADING}</span>
        </div>
      )}
      {error && <ErrorMessage message={error} />}
      {!isLoading && !error && (
        <RepoList repos={filteredRepos} selectedRepo={selectedRepo} onRepoSelect={onRepoSelect} />
      )}
    </div>
  );
}
