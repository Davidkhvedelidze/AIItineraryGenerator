import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./blog.module.css";

type BlogPaginationProps = {
  currentPage: number;
  totalPages: number;
};

type PageItem = number | "start-ellipsis" | "end-ellipsis";

function getPageItems(currentPage: number, totalPages: number): PageItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const items: PageItem[] = [1];
  const rangeStart = Math.max(2, currentPage - 1);
  const rangeEnd = Math.min(totalPages - 1, currentPage + 1);

  if (rangeStart > 2) {
    items.push("start-ellipsis");
  }

  for (let page = rangeStart; page <= rangeEnd; page += 1) {
    items.push(page);
  }

  if (rangeEnd < totalPages - 1) {
    items.push("end-ellipsis");
  }

  items.push(totalPages);
  return items;
}

function getPageHref(page: number) {
  return page === 1 ? "/blog" : `/blog?page=${page}`;
}

export function BlogPagination({
  currentPage,
  totalPages,
}: BlogPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const pageItems = getPageItems(currentPage, totalPages);

  return (
    <nav
      aria-label="Blog pagination"
      className={`mt-10 border-t pt-8 sm:mt-12 ${styles.border}`}
    >
      <p className={`mb-5 text-center text-sm ${styles.muted}`}>
        Page {currentPage} of {totalPages}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {currentPage > 1 ? (
          <Link
            href={getPageHref(currentPage - 1)}
            rel="prev"
            className={`inline-flex min-h-11 items-center gap-1 rounded-full border px-3 text-sm font-semibold sm:px-4 ${styles.border} ${styles.accent}`}
          >
            <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            <span className="hidden sm:inline">Previous</span>
            <span className="sr-only sm:hidden">Previous page</span>
          </Link>
        ) : null}

        {pageItems.map((item) =>
          typeof item === "number" ? (
            item === currentPage ? (
              <span
                key={item}
                aria-current="page"
                aria-label={`Page ${item}, current page`}
                className="flex h-11 min-w-11 items-center justify-center rounded-full bg-[#244b3b] px-3 text-sm font-semibold text-[#fffdf6]"
              >
                {item}
              </span>
            ) : (
              <Link
                key={item}
                href={getPageHref(item)}
                aria-label={`Go to page ${item}`}
                className={`flex h-11 min-w-11 items-center justify-center rounded-full border px-3 text-sm font-semibold transition-colors hover:bg-[var(--journal-soft)] ${styles.border} ${styles.accent}`}
              >
                {item}
              </Link>
            )
          ) : (
            <span
              key={item}
              aria-hidden="true"
              className={`flex h-11 min-w-8 items-center justify-center ${styles.muted}`}
            >
              …
            </span>
          ),
        )}

        {currentPage < totalPages ? (
          <Link
            href={getPageHref(currentPage + 1)}
            rel="next"
            className={`inline-flex min-h-11 items-center gap-1 rounded-full border px-3 text-sm font-semibold sm:px-4 ${styles.border} ${styles.accent}`}
          >
            <span className="hidden sm:inline">Next</span>
            <span className="sr-only sm:hidden">Next page</span>
            <ChevronRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        ) : null}
      </div>
    </nav>
  );
}
