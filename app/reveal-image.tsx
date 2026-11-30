'use client';

import {useState} from 'react';
import Image, {type ImageProps} from 'next/image';
import './reveal-image.css';

export default function RevealImage({alt, className, onLoad, onError, src, ...props}: ImageProps) {
  const [settled, setSettled] = useState<{src: ImageProps['src']; state: 'loaded' | 'error'}>();
  const state = settled?.src === src ? settled.state : 'loading';

  return <Image {...props} src={src} alt={alt}
    className={className ? className + ' reveal-image' : 'reveal-image'}
    data-image-state={state}
    onLoad={event => {
      if (event.currentTarget.naturalWidth > 0) setSettled({src, state: 'loaded'});
      onLoad?.(event);
    }}
    onError={event => {
      setSettled({src, state: 'error'});
      onError?.(event);
    }}/>;
}
