"use client";

import { useState } from "react";
import Image from "next/image";
import type { GitHubRepo } from "@/shared/types/github";
import { RepoSelector } from "./RepoSelector";
import { FileUploader } from "./FileUploader";
import { VerifyButton } from "./VerifyButton";
import { VerificationResultView } from "./VerificationResultView";
import { useFileUpload } from "../hooks/useFileUpload";
import { useVerification } from "../hooks/useVerification";
import { parseSDDSpec } from "@/modules/verification";
import { signOut } from "next-auth/react";
import { Button } from "@/shared/ui/Button";
import { ErrorMessage } from "@/shared/ui/ErrorMessage";
import { MESSAGES } from "@/shared/constants/messages";

interface DashboardClientProps {
  userName: string;
  userImage: string;
}

export function DashboardClient({ userName, userImage }: DashboardClientProps) {
  const [selectedRepo, setSelectedRepo] = useState<GitHubRepo | null>(null);
  const {
    uploadedFile,
    handleFileUpload,
    handleFileRemove,
    error: uploadError,
  } = useFileUpload();
  const {
    result,
    isVerifying,
    error: verifyError,
    runVerification,
  } = useVerification();

  const handleVerify = async () => {
    if (!selectedRepo || !uploadedFile) return;

    const spec = parseSDDSpec(uploadedFile.content, uploadedFile.format);
    await runVerification(
      selectedRepo.fullName,
      selectedRepo.defaultBranch,
      spec
    );
  };

  const canVerify =
    selectedRepo !== null && uploadedFile !== null && !isVerifying;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">
            SDD Review Dashboard
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600 hidden sm:inline">
              {userName}
            </span>
            {userImage && (
              <Image
                src={userImage}
                alt={userName}
                width={32}
                height={32}
                className="rounded-full"
              />
            )}
            <Button
              variant="secondary"
              size="sm"
              onClick={() => signOut()}
            >
              {MESSAGES.AUTH.LOGOUT_BUTTON}
            </Button>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 좌측: Repo 선택 */}
          <div>
            <RepoSelector
              onRepoSelect={setSelectedRepo}
              selectedRepo={selectedRepo}
            />
          </div>

          {/* 우측: 파일 업로드 + 검증 */}
          <div className="space-y-6">
            {selectedRepo && (
              <>
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">
                    선택된 저장소
                  </h2>
                  <p className="text-sm text-gray-700 font-medium">
                    {selectedRepo.fullName}
                  </p>
                  {selectedRepo.description && (
                    <p className="text-sm text-gray-500 mt-1">
                      {selectedRepo.description}
                    </p>
                  )}
                  <p className="text-xs text-gray-400 mt-2">
                    브랜치: {selectedRepo.defaultBranch}
                  </p>
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">
                    SDD 스펙 파일 업로드
                  </h2>
                  <FileUploader
                    onFileUpload={handleFileUpload}
                    uploadedFile={uploadedFile}
                    onFileRemove={handleFileRemove}
                    error={uploadError}
                  />
                </div>

                <VerifyButton
                  disabled={!canVerify}
                  loading={isVerifying}
                  onClick={handleVerify}
                />

                {verifyError && <ErrorMessage message={verifyError} />}
              </>
            )}
          </div>
        </div>

        {/* 검증 결과 - 전체 너비 */}
        {result && (
          <div className="mt-8">
            <VerificationResultView result={result} />
          </div>
        )}
      </main>
    </div>
  );
}
