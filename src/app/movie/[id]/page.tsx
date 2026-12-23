// loading이 아닌 서스펜스 방식

import Link from "next/link";
import { getMovieDetailCreditsData, getMovieDetailData } from "@/lib/api";
import MovieDetailPoster from "@/components/movies/MovieDetailPoster";
import { formatMinutesToHourMin } from "@/lib/utils";
import MovieVideoSection from "@/components/movies/MovieVideoSection";
import { Suspense } from "react";
import { MovieRelatedSectionSkeleton, MovieVideoSectionSkeleton } from "@/components/ui/Skeletons";
import MovieRelatedSection from "@/components/movies/MovieRelatedSection";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [movie] = await Promise.all([getMovieDetailData(id)]);

  return {
    title: `Wave - ${movie.title}`,
  };
}

export default async function MovieDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [movie, credits] = await Promise.all([getMovieDetailData(id), getMovieDetailCreditsData(id)]);

  const casting = credits.cast
    .filter((v) => v.known_for_department === "Acting" && v.order <= 4)
    .map((c) => c.name)
    .join(", ");
  const director = credits.crew.filter((v) => v.job === "Director").map((c) => c.name)[0];
  const production = movie.production_companies.map((c) => c.name).join(" · ");

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Video Section */}
      <Suspense fallback={<MovieVideoSectionSkeleton />}>
        <MovieVideoSection id={id} />
      </Suspense>

      {/* Movie Info Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">{movie.title}</h1>

            <div className="flex items-center gap-3 mb-6">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-green-600 text-white text-sm font-bold">{movie.vote_average}</span>
              <span className="text-muted-foreground">
                {movie.genres.map((genre) => genre.name).join(", ")} · {movie.runtime && formatMinutesToHourMin(movie.runtime)}
              </span>
            </div>

            <div className="space-y-4 text-foreground">
              <p>
                <span className="font-semibold">Director:</span>
                <span className="text-muted-foreground ml-1">{director}</span>
              </p>
              <p>
                <span className="font-semibold">Casting:</span>
                <span className="text-muted-foreground ml-1">{casting}</span>
              </p>
              <p>
                <span className="font-semibold">Production:</span>
                <span className="text-muted-foreground ml-1">{production}</span>
              </p>
            </div>

            <p className="mt-6 text-muted-foreground leading-relaxed">{movie.overview}</p>
          </div>

          <div className="md:w-64 shrink-0">
            <div className="relative aspect-2/3 rounded-lg overflow-hidden bg-secondary">
              {/* 포스터 이미지 없을 때 */}
              {/* /placeholder.svg */}
              <MovieDetailPoster img={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`} />
            </div>
          </div>
        </div>
      </section>

      {/* Related Movies Section */}
      <Suspense fallback={<MovieRelatedSectionSkeleton />}>
        <MovieRelatedSection id={id} />
      </Suspense>

      {/* Back Link */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
          </svg>
          홈으로 돌아가기
        </Link>
      </div>
    </div>
  );
}
