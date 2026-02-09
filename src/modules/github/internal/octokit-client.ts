import { Octokit } from "@octokit/rest";

export function createOctokitClient(accessToken: string): Octokit {
  return new Octokit({ auth: accessToken });
}
