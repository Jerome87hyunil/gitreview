import Link from "next/link";
import { ROUTES } from "@/shared/constants/routes";
import { MESSAGES } from "@/shared/constants/messages";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="text-center max-w-2xl px-4">
        <div className="mb-6">
          <svg
            className="mx-auto h-16 w-16 text-gray-900"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
          {MESSAGES.AUTH.LOGIN_TITLE}
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 mb-8">
          {MESSAGES.AUTH.LOGIN_SUBTITLE}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={ROUTES.LOGIN}
            className="inline-flex items-center px-8 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors shadow-lg"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            시작하기
          </Link>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="text-2xl mb-2">1</div>
            <h3 className="font-semibold text-gray-900 mb-1">GitHub 연결</h3>
            <p className="text-sm text-gray-500">
              GitHub 계정으로 로그인하여 저장소에 접근
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="text-2xl mb-2">2</div>
            <h3 className="font-semibold text-gray-900 mb-1">
              SDD 스펙 업로드
            </h3>
            <p className="text-sm text-gray-500">
              검증에 사용할 SDD 스펙 파일을 업로드
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="text-2xl mb-2">3</div>
            <h3 className="font-semibold text-gray-900 mb-1">자동 검증</h3>
            <p className="text-sm text-gray-500">
              저장소 구조를 SDD 스펙과 자동으로 비교 검증
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
