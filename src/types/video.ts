export interface Channel {
  name: string;
  profileImageUrl: string;
  subscriberCount?: string;
}

export interface VideoItemType {
  id: string;
  title: string;
  thumbnailUrl: string;
  publishedAt: string;
  totalView: string | number;
  channel: Channel;
  videoUrl?: string;
  description?: string;
}

export type ApiVideo = {
  id: string;
  published_at: string;
  thumbnail_url: string;
  title: string;
  view_count: string | number;
  video_url?: string;
  description?: string;
  channel: {
    name: string;
    profile_image_url: string;
    subscriber_count?: string;
  };
};

/** API response for videos list (home, trending, gaming) */
export interface ApiVideosResponse {
  videos?: ApiVideo[];
}

/** API response for single video details */
export interface ApiVideoDetailsResponse {
  video_details: ApiVideo;
}

export function mapApiVideoToItem(api: ApiVideo): VideoItemType {
  return {
    id: api.id,
    publishedAt: api.published_at,
    thumbnailUrl: api.thumbnail_url,
    title: api.title,
    totalView: api.view_count,
    videoUrl: api.video_url,
    description: api.description,
    channel: {
      name: api.channel.name,
      profileImageUrl: api.channel.profile_image_url,
      subscriberCount: api.channel.subscriber_count,
    },
  };
}
