import React from 'react';
import { eventById } from '../data/events/index.js';
import { organizations } from '../data/organizations/index.js';
import { Icon } from '../shared/components/Icon.jsx';
import { Image } from '../shared/components/Image.jsx';
import { pages } from './pages.js';

const archiveBanners = {
  organizations: [eventById.shield, `${organizations.length} tổ chức · Vai trò của từng nhân vật và các mốc liên quan`],
  atlas: [eventById.loki2, 'Đối chiếu các thực tại và tra thuật ngữ qua những cảnh phim cụ thể.'],
  sources: [null, 'Tư liệu về dòng thời gian, nhân vật và hình ảnh trong kho hồ sơ.'],
};

export function PageHeader({ page }) {
  const { icon, heading } = pages[page];
  const [art, description] = archiveBanners[page];
  return <div className="shell page-header">
    <div className="page-banner">
      {art && <Image urls={art.images} label="" kind="page-art" sizes="(max-width: 1000px) 720px, 940px" eager decorative fallback={icon} />}
      <div className="page-heading"><span className="page-icon"><Icon name={icon} /></span><h1>{heading}</h1><p>{description}</p></div>
    </div>
  </div>;
}
