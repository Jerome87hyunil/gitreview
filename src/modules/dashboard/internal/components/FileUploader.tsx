"use client";

import { useRef, useState, DragEvent } from "react";
import type { UploadedFile } from "@/shared/types/verification";
import { MESSAGES } from "@/shared/constants/messages";
import { UPLOAD } from "@/shared/constants/upload";
import { FilePreview } from "./FilePreview";

interface FileUploaderProps {
  onFileUpload: (file: File) => Promise<void>;
  uploadedFile: UploadedFile | null;
  onFileRemove: () => void;
  error: string | null;
}

export function FileUploader({
  onFileUpload,
  uploadedFile,
  onFileRemove,
  error,
}: FileUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = async (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) await onFileUpload(file);
  };

  const handleClick = () => inputRef.current?.click();

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) await onFileUpload(file);
    if (inputRef.current) inputRef.current.value = "";
  };

  if (uploadedFile) {
    return <FilePreview file={uploadedFile} onRemove={onFileRemove} />;
  }

  return (
    <div className="space-y-2">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        role="button"
        tabIndex={0}
        aria-label="SDD 스펙 파일 업로드"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") handleClick();
        }}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          isDragging
            ? "border-gray-900 bg-gray-50"
            : "border-gray-300 hover:border-gray-400"
        }`}
      >
        <svg
          className="mx-auto h-10 w-10 text-gray-400 mb-3"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
          />
        </svg>
        <p className="text-sm text-gray-600">{MESSAGES.UPLOAD.DRAG_DROP}</p>
        <p className="text-xs text-gray-400 mt-1">
          {MESSAGES.UPLOAD.SUPPORTED_FORMATS}
        </p>
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept={UPLOAD.ACCEPTED_EXTENSIONS.join(",")}
          onChange={handleChange}
          aria-hidden="true"
        />
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
