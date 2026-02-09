"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import type { GitHubRepo } from "@/shared/types/github";
import { ROUTES } from "@/shared/constants/routes";
import { MESSAGES } from "@/shared/constants/messages";

interface UseReposReturn {
  repos: GitHubRepo[];
  filteredRepos: GitHubRepo[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  refetch: () => void;
}

export function useRepos(): UseReposReturn {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchRepos = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(ROUTES.API.REPOS);
      const data = await response.json();
      if (data.success) {
        setRepos(data.data);
      } else {
        setError(data.error?.message ?? MESSAGES.ERROR.GITHUB_API);
      }
    } catch {
      setError(MESSAGES.ERROR.NETWORK);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRepos();
  }, [fetchRepos]);

  const filteredRepos = useMemo(() => {
    if (!searchQuery.trim()) return repos;
    const query = searchQuery.toLowerCase();
    return repos.filter((repo) =>
      repo.name.toLowerCase().includes(query)
    );
  }, [repos, searchQuery]);

  return {
    repos,
    filteredRepos,
    isLoading,
    error,
    searchQuery,
    setSearchQuery,
    refetch: fetchRepos,
  };
}
