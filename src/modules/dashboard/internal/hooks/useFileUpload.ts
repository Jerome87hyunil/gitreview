"use client";

import { useState, useCallback } from "react";
import type { UploadedFile } from "@/shared/types/verification";
import { UPLOAD } from "@/shared/constants/upload";
import { MESSAGES } from "@/shared/constants/messages";

interface UseFileUploadReturn {
  uploadedFile: UploadedFile | null;
  handleFileUpload: (file: File) => Promise<void>;
  handleFileRemove: () => void;
  error: string | null;
}

export function useFileUpload(): UseFileUploadReturn {
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = useCallback(async (file: File) => {
    setError(null);

    const extension = `.${file.name.split(".").pop()?.toLowerCase()}`;
    if (
      !UPLOAD.ACCEPTED_EXTENSIONS.includes(
        extension as (typeof UPLOAD.ACCEPTED_EXTENSIONS)[number]
      )
    ) {
      setError(MESSAGES.UPLOAD.INVALID_FORMAT);
      return;
    }

    if (file.size > UPLOAD.MAX_FILE_SIZE_BYTES) {
      setError(MESSAGES.UPLOAD.FILE_TOO_LARGE);
      return;
    }

    const content = await readFileAsText(file);
    const format = extension.replace(".", "") as UploadedFile["format"];

    setUploadedFile({
      name: file.name,
      size: file.size,
      type: file.type,
      content,
      format,
    });
  }, []);

  const handleFileRemove = useCallback(() => {
    setUploadedFile(null);
    setError(null);
  }, []);

  return { uploadedFile, handleFileUpload, handleFileRemove, error };
}

function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("파일 읽기 실패"));
    reader.readAsText(file, "utf-8");
  });
}
