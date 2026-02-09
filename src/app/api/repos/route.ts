import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { createOctokitClient, fetchUserRepos } from "@/modules/github";
import type { ApiResponse, ApiErrorResponse } from "@/shared/types/api";
import type { GitHubRepo } from "@/shared/types/github";

export async function GET(): Promise<NextResponse<ApiResponse<GitHubRepo[]> | ApiErrorResponse>> {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: { code: "UNAUTHORIZED", message: "로그인이 필요합니다" } } as ApiErrorResponse,
        { status: 401 }
      );
    }

    const accessToken = (session as unknown as { user: { accessToken: string } }).user.accessToken;
    if (!accessToken) {
      return NextResponse.json(
        { success: false, error: { code: "UNAUTHORIZED", message: "GitHub 액세스 토큰이 없습니다" } } as ApiErrorResponse,
        { status: 401 }
      );
    }

    const octokit = createOctokitClient(accessToken);
    const repos = await fetchUserRepos(octokit);

    return NextResponse.json({ success: true, data: repos } as ApiResponse<GitHubRepo[]>);
  } catch {
    return NextResponse.json(
      { success: false, error: { code: "GITHUB_API_ERROR", message: "GitHub API 요청에 실패했습니다" } } as ApiErrorResponse,
      { status: 500 }
    );
  }
}
