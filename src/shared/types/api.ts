import type { GitHubRepo } from "./github";
import type { VerificationResult, SDDSpec } from "./verification";

export interface ApiResponse<T> {
  success: true;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
  };
}

export type ApiResult<T> = ApiResponse<T> | ApiErrorResponse;

export type ReposApiResponse = ApiResult<GitHubRepo[]>;

export interface VerifyApiRequest {
  repoFullName: string;
  branch: string;
  spec: SDDSpec;
}

export type VerifyApiResponse = ApiResult<VerificationResult>;
