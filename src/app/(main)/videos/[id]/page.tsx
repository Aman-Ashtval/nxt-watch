import { VideoDetailContent } from "@/components/video-detail/video-detail-content";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function VideoDetailPage({ params }: PageProps) {
  const { id } = await params;
  return <VideoDetailContent videoId={id} />;
}
