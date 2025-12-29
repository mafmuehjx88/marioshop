
'use client';

import * as React from 'react';
import Autoplay from 'embla-carousel-autoplay';

import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { PlaceholderImage } from '@/lib/types';

const carouselImages: (PlaceholderImage | undefined)[] = [
    {
        imageUrl: 'https://i.ibb.co/gbhjpnnk/IMG-20251115-092647-596.jpg',
        description: 'Home screen banner',
        imageHint: 'A promotional banner for the application'
    }
]

export default function ImageCarousel() {
  const plugin = React.useRef(
    Autoplay({ delay: 30000, stopOnInteraction: true })
  );

  return (
    <Carousel
      plugins={[plugin.current]}
      className="w-full"
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
    >
      <CarouselContent>
        {carouselImages.map((img, index) => (
          img && (
            <CarouselItem key={index}>
                <Card className='overflow-hidden'>
                  <CardContent className="flex aspect-video items-center justify-center p-0">
                     <img 
                        src={img.imageUrl} 
                        alt={img.description} 
                        className="w-full h-full object-contain"
                        data-ai-hint={img.imageHint}
                        loading="eager"
                     />
                  </CardContent>
                </Card>
            </CarouselItem>
          )
        ))}
      </CarouselContent>
    </Carousel>
  );
}
