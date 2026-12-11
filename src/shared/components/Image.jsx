import React, { useState } from 'react';
import { Icon } from './Icon.jsx';

function responsiveImage(url) {
  if (/^https:\/\/disney\.images\.edge\.bamgrid\.com\//.test(url) && /[?&]width=\d+/.test(url)) {
    return [128, 320, 640, 960, 1280, 1600, 1920, 2560].map(width => `${url.replace(/([?&]width=)\d+/, (_, key) => `${key}${width}`)} ${width}w`).join(', ');
  }
  if (url.startsWith('https://image.tmdb.org/t/p/w780/')) {
    return [185, 342, 500, 780].map(width => `${url.replace('/w780/', `/w${width}/`)} ${width}w`).join(', ');
  }
  if (url.startsWith('https://lumiere-a.akamaihd.net/v1/images/')) {
    const source = new URL(url);
    const width = Number(source.searchParams.get('region')?.split(',')[2]);
    if (width >= 640) {
      return [...new Set([128, 320, 640, 960, 1280, 1600, 1920, 2560].filter(size => size < width).concat(width))].map(size => {
        source.searchParams.set('width', size);
        return `${source.href} ${size}w`;
      }).join(', ');
    }
  }
}

export function Image({ urls = [], label, kind = '', sizes = '(max-width: 600px) 100vw, 480px', eager = false, decorative = false, fallback = 'image', onUnavailable }) {
  const candidates = [...new Set(urls.filter(Boolean))];
  const key = candidates.join('|');
  return <ImageCandidates key={key} candidates={candidates} label={label} kind={kind} sizes={sizes} eager={eager} decorative={decorative} fallback={fallback} onUnavailable={onUnavailable} />;
}

function ImageCandidates({ candidates, label, kind, sizes, eager, decorative, fallback, onUnavailable }) {
  const [index, setIndex] = useState(0);
  const [shape, setShape] = useState(null);
  const [original, setOriginal] = useState(false);
  const url = candidates[index];
  const srcSet = url && !original ? responsiveImage(url) : undefined;
  return (
    <div className={`image ${kind} ${url && !shape ? 'image-loading' : ''}`} data-shape={shape || undefined} aria-hidden={decorative || undefined}>
      {url ? (
        <img key={`${url}-${original}`} src={url} srcSet={srcSet} sizes={sizes} alt={decorative ? '' : label} className={shape ? 'loaded' : ''}
          loading={eager ? 'eager' : 'lazy'} fetchPriority={eager && kind === 'hero-image' ? 'high' : undefined} decoding="async" referrerPolicy="no-referrer"
          onLoad={({ currentTarget: img }) => setShape(img.naturalWidth >= img.naturalHeight * 1.18 ? 'landscape' : 'portrait')} onError={({ currentTarget: img }) => {
            setShape(null);
            if (srcSet && img.currentSrc !== img.src) {
              setOriginal(true);
              return;
            }
            setOriginal(false);
            setIndex(index + 1);
            if (index + 1 >= candidates.length) onUnavailable?.();
          }} />
      ) : (
        <div className="image-fallback" role={decorative ? undefined : 'img'} aria-label={decorative ? undefined : `Chưa có ảnh cho ${label}`}>
          <Icon name={fallback} />
        </div>
      )}
    </div>
  );
}
