import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { createOctokitClient, fetchRepoTree } from "@/modules/github";
import {
  runVerification,
  getDefaultRules,
} from "@/modules/verification";
import type { VerifyApiRequest } from "@/shared/types/api";
import type { ApiResponse, ApiErrorResponse } from "@/shared/types/api";
import type { VerificationResult } from "@/shared/types/verification";

export async function POST(
  request: Request
): Promise<NextResponse<ApiResponse<VerificationResult> | ApiErrorResponse>> {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        {
          success: false,
          error: { code: "UNAUTHORIZED", message: "로그인이 필요합니다" },
        },
        { status: 401 }
      );
    }

    const accessToken = (
      session as unknown as { user: { accessToken: string } }
    ).user.accessToken;
    if (!accessToken) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "UNAUTHORIZED",
            message: "GitHub 액세스 토큰이 없습니다",
          },
        },
        { status: 401 }
      );
    }

    const body: VerifyApiRequest = await request.json();
    const { repoFullName, branch, spec } = body;

    if (!repoFullName || !branch) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "INVALID_REQUEST",
            message: "repoFullName과 branch는 필수입니다",
          },
        },
        { status: 400 }
      );
    }

    const [owner, repo] = repoFullName.split("/");
    if (!owner || !repo) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "INVALID_REQUEST",
            message: "유효하지 않은 저장소 형식입니다",
          },
        },
        { status: 400 }
      );
    }

    const octokit = createOctokitClient(accessToken);
    const tree = await fetchRepoTree(octokit, owner, repo, branch);

    const defaultRules = getDefaultRules();
    const customRules = spec?.rules ?? [];
    const allRules = [...defaultRules, ...customRules];

    const result = runVerification(repoFullName, tree, allRules);

    return NextResponse.json({ success: true, data: result });
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "VERIFICATION_ERROR",
          message: "검증 중 오류가 발생했습니다",
        },
      },
      { status: 500 }
    );
  }
}
