import { useState } from 'react';

type Props = {
  src: string;
  alt?: string;
  className?: string;
};

export const ImageWithPlaceholder = ({ src, alt, className }: Props) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gray-200 rounded" />
      )}

      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-cover rounded transition-opacity ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        onLoad={() => setLoaded(true)}
        onError={(e) => {
          e.currentTarget.src = '/placeholder.png';
          setLoaded(true);
        }}
      />
    </div>
  );
};
