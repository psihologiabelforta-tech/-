import React, { useState } from 'react';
import { Scissors } from 'lucide-react';

interface FramedImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}

export const FramedImage: React.FC<FramedImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-ink text-paper p-6 text-center ${className}`}
      >
        <Scissors className="h-8 w-8 text-khaki mb-3" />
        <p className="font-display text-sm uppercase tracking-wider text-paper">
          {alt}
        </p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-ink ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
};
