import React, {useState} from 'react';
import {Scissors} from 'lucide-react';

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
  containerClassName?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackTitle,
  loading = 'lazy',
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle || 'Murat Ocak Hair Palace'}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F2E8D8] via-[#FAF6EE] to-[#E6D7BE] text-[#4A423B] p-6 text-center ${containerClassName} ${className}`}
      >
        <Scissors className="w-6 h-6 text-[#C99A3B] mb-2" strokeWidth={1.6} />
        <span className="font-editorial text-lg font-semibold text-[#14110F]">
          {fallbackTitle || 'Murat Ocak Hair Palace'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
};
