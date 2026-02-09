export interface GitHubUser {
  id: string;
  name: string;
  email: string;
  image: string;
  accessToken: string;
}

export interface ExtendedSession {
  user: GitHubUser;
  expires: string;
}
