import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Skeleton } from "@/components/ui/skeleton";
import styles from "@/components/blog/blog.module.css";

// Mirrors the order of tiles in BlogMosaic so the skeleton has the same shape.
const mosaicTiles = [
  styles.tileLarge,
  styles.tileTall,
  "info",
  "",
  styles.tileTall,
  "info",
  styles.tileWide,
  styles.tileWide,
  "",
];

export default function BlogLoading() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main
        aria-busy="true"
        aria-label="Loading travel stories"
        className={`flex-1 ${styles.journal}`}
      >
        <div className="container max-w-6xl pb-16 pt-10 sm:pb-20 sm:pt-14">
          <div className="mb-8 flex flex-col gap-4 sm:mb-10 md:flex-row md:items-end md:justify-between md:gap-10">
            <div className="space-y-4">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-10 w-72 sm:h-12 sm:w-[26rem]" />
            </div>
            <div className="w-full max-w-sm space-y-2 md:items-end">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3 md:ml-auto" />
            </div>
          </div>

          <div className={styles.mosaic}>
            {mosaicTiles.map((size, index) =>
              size === "info" ? (
                <div
                  key={index}
                  className={`${styles.infoTile} animate-pulse opacity-60`}
                />
              ) : (
                <Skeleton
                  key={index}
                  className={`h-full w-full rounded-[0.25rem] ${size}`}
                />
              ),
            )}
          </div>

          <div className="mt-14 sm:mt-20">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-3">
                <Skeleton className="h-8 w-64" />
                <Skeleton className="h-4 w-56" />
              </div>
              <Skeleton className="h-12 w-full rounded-full sm:max-w-xs" />
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {[24, 28, 24, 32].map((width, index) => (
                <Skeleton
                  key={index}
                  className="h-11 rounded-full"
                  style={{ width: `${width * 4}px` }}
                />
              ))}
            </div>
            <div className={`mb-7 mt-6 border-t pt-5 ${styles.border}`}>
              <Skeleton className="h-4 w-48" />
            </div>
            <div className={styles.tileGrid}>
              {Array.from({ length: 6 }, (_, index) => (
                <Skeleton
                  key={index}
                  className="h-full w-full rounded-[0.25rem]"
                />
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
