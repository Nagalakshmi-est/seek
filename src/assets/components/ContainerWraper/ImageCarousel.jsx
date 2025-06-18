import React from 'react';
import { Box, Image } from '@chakra-ui/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

// Static banner imports
import banner1 from '../../Images/Banner.png';
import banner2 from '../../Images/Banner.png';
import banner3 from '../../Images/Banner.png';

const images = [banner1, banner2, banner3];

const ImageCarousel = () => {
    return (
        <Box
            as="section"
            w="100%"
            maxW="1400px"
            mx="auto"
            my={6}
            px={{ base: 0, md: 0 }}
            overflow="hidden"
        >
            <Swiper
                slidesPerView={1}
                loop
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                modules={[Autoplay]}
                style={{ width: '100%' }}
            >
                {images.map((src, idx) => (
                    <SwiperSlide key={idx}>
                        <Image
                            src={src}
                            alt={`Slide ${idx + 1}`}
                            w="100%"       // full container width
                            h="auto"       // height adjusts to image ratio
                            objectFit="contain" // shows entire image
                            objectPosition="top"
                            display="block"     // remove inline-block gaps
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </Box>
    );
};

export default ImageCarousel;
