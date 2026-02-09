// Auth.js v5에서는 NextAuth 설정이 src/auth.ts에 통합됩니다.
// 이 파일은 모듈 구조 유지를 위해 auth 설정을 re-export합니다.
export { auth, signIn, signOut, handlers } from "@/auth";
