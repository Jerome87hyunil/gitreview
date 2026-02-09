"use client";

import { Card } from "@/shared/ui/Card";
import { Badge } from "@/shared/ui/Badge";
import type { GitHubRepo } from "@/shared/types/github";

interface RepoCardProps {
  repo: GitHubRepo;
  isSelected: boolean;
  onSelect: (repo: GitHubRepo) => void;
}

export function RepoCard({ repo, isSelected, onSelect }: RepoCardProps) {
  const updatedDate = new Date(repo.updatedAt).toLocaleDateString("ko-KR");

  return (
    <Card onClick={() => onSelect(repo)} selected={isSelected}>
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-gray-900 truncate">{repo.name}</h3>
          {repo.description && (
            <p className="text-xs text-gray-500 mt-1 line-clamp-2">{repo.description}</p>
          )}
          <div className="flex items-center gap-2 mt-2">
            {repo.language && <Badge>{repo.language}</Badge>}
            {repo.isPrivate && <Badge variant="warning">Private</Badge>}
            <span className="text-xs text-gray-400">{updatedDate}</span>
          </div>
        </div>
        {isSelected && (
          <svg className="w-5 h-5 text-gray-900 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        )}
      </div>
    </Card>
  );
}
