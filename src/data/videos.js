import { asset } from '../lib/asset';

const formatDuration = (seconds) => {
  const value = Number(seconds) || 0;
  const m = Math.floor(value / 60);
  const s = Math.floor(value % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

export const videos = [
  {
    bvid: 'BV1GGMR6AEUF',
    title: '国家植物园',
    caption: '自然与光影',
    cover: asset('images/videos/guojiazhiwuyuan.jpg'),
    durationSeconds: 100,
    views: 21,
    url: 'https://www.bilibili.com/video/BV1GGMR6AEUF/',
  },
  {
    bvid: 'BV1XCg66hEwv',
    title: '中国农业大学东校区记录素材',
    caption: '校园纪实',
    cover: asset('images/videos/cau-east-campus.jpg'),
    durationSeconds: 148,
    views: 131,
    url: 'https://www.bilibili.com/video/BV1XCg66hEwv/',
  },
].map((video) => ({
  ...video,
  duration: formatDuration(video.durationSeconds),
}));
