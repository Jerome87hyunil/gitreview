"use client";

import type { UploadedFile } from "@/shared/types/verification";
import { Badge } from "@/shared/ui/Badge";
import { Button } from "@/shared/ui/Button";

interface FilePreviewProps {
  file: UploadedFile;
  onRemove: () => void;
}

const BYTES_PER_KB = 1024;

export function FilePreview({ file, onRemove }: FilePreviewProps) {
  const sizeKB = (file.size / BYTES_PER_KB).toFixed(1);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <svg
          className="w-8 h-8 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        <div>
          <p className="text-sm font-medium text-gray-900">{file.name}</p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-gray-500">{sizeKB} KB</span>
            <Badge>{file.format.toUpperCase()}</Badge>
          </div>
        </div>
      </div>
      <Button variant="danger" size="sm" onClick={onRemove}>
        삭제
      </Button>
    </div>
  );
}
