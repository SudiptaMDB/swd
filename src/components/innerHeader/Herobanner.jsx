import React from 'react';
import BannerOverlay from './BannerOverlay';
import BannerContent from './BannerContent';

const HeroBanner = ({ 
  subtitle = 'HERE ARE OUR UPCOMING MEETINGS',
  title = 'UPCOMING MEETINGS',
  backgroundImage = 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1920&q=80',
  overlayOpacity = 0.5,
  ctaButton
}) => {
  return (
    <section 
      className="relative min-h-[400px] md:min-h-[400px] flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* Dark Overlay */}
      <BannerOverlay opacity={overlayOpacity} />
      
      {/* Content */}
      <BannerContent 
        subtitle={subtitle}
        title={title}
        ctaButton={ctaButton}
      />
    </section>
  );
};

export default HeroBanner;