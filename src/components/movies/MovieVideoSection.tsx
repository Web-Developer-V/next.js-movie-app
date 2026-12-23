import { getMovieDetailVideoData } from "@/lib/api";

export default async function MovieVideoSection({id}: {id: string}) {
    const video = await getMovieDetailVideoData(id);

  return (
      <section className="bg-secondary">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="relative aspect-video rounded-lg overflow-hidden bg-black">
            {/* 비메오는 `https://player.vimeo.com/video/${video.key}` */}
            {video ? (
              <iframe
                src={video.site === "Vimeo" ? `https://player.vimeo.com/video/${video.key}` : `https://www.youtube.com/embed/${video.key}`}
                title={`원 배틀 애프터 어나더 트레일러`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            ) : (
              <div className="flex items-center justify-center min-h-full">
                <p className="text-xl">트레일러 정보가 없습니다.</p>
              </div>
            )}

            {/* 트레일러가 없을 때 */}
            {/* <div className="flex items-center justify-center min-h-full">
              <p className="text-xl">트레일러 정보가 없습니다.</p>
            </div> */}
          </div>
        </div>
      </section>
  );
}