// src/app/not-found.tsx

import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-6">
      <div className="w-full max-w-md rounded-xl border bg-white p-8 text-center shadow-lg">
        {/* Mã lỗi */}
        <h1 className="text-6xl font-bold text-blue-600">404</h1>

        {/* Tiêu đề */}
        <h2 className="mt-4 text-2xl font-semibold text-gray-800">
          Ticket Not Found
        </h2>

        {/* Mô tả */}
        <p className="mt-3 text-gray-500">
          The ticket you are looking for does not exist or may have been
          removed.
        </p>

        {/* Nút quay lại */}
        <Link
          href="/tickets"
          className="mt-8 inline-flex rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
        >
          Back to Ticket List
        </Link>
      </div>
    </main>
  );
}
