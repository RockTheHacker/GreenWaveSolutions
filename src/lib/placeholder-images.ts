import data from '@/app/lib/placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

/**
 * Defensive export to prevent TypeError during Server Side Rendering 
 * or build if the JSON module is not yet resolved.
 */
export const PlaceHolderImages: ImagePlaceholder[] = (data && data.placeholderImages) 
  ? (data.placeholderImages as ImagePlaceholder[]) 
  : [];