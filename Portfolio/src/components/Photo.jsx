import small from '../assets/profile-sm.jpg';
import smallWebp from '../assets/profile-sm.webp';
import large from '../assets/profile.jpg';
import largeWebp from '../assets/profile.webp';
import { profile } from '../data/content';

export default function Photo({ priority = false, className = '' }) {
  return (
    <figure className={className}>
      <picture>
        <source type="image/webp" srcSet={`${smallWebp} 480w, ${largeWebp} 960w`} sizes="(min-width: 1024px) 28rem, 90vw" />
        <img
          src={large}
          srcSet={`${small} 480w, ${large} 960w`}
          sizes="(min-width: 1024px) 28rem, 90vw"
          alt={`Portrait of ${profile.name}, wearing glasses and a dark suit`}
          width={960}
          height={1200}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          className="aspect-[4/5] w-full rounded-xl object-cover object-top"
        />
      </picture>
    </figure>
  );
}
