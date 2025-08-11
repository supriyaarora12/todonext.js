"use client";

import Link from "next/link";

interface PaginationProps {
  total: number;
  perPage: number;
  currentPage: number;
}

export default function Pagination({ total, perPage, currentPage }: PaginationProps) {
  const totalPages = Math.ceil(total / perPage);

  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center mt-4 space-x-2">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <Link
          key={page}
          href={`/?page=${page}`}
          className={`px-4 py-2 rounded ${
            currentPage === page
              ? "bg-white text-purple-600 font-bold"
              : "bg-purple-300 text-white hover:bg-purple-400"
          }`}
        >
          {page}
        </Link>
      ))}
    </div>
  );
}
