import { useEffect, useRef } from 'react'

// Error events can precede hydration. Recover using the already rendered image;
// normal later failures still use the component's onError handler.
export function useImageFailureRecovery(source, onFailure) {
  const imageRef = useRef(null)
  useEffect(() => {
    const image = imageRef.current
    if (source && image?.complete && image.naturalWidth === 0) onFailure()
  }, [source, onFailure])
  return imageRef
}
