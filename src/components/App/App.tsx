import { useState, useEffect } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import "swiper/css";

import Header from "../Header/Header";
import HeroBlock from "../HeroBlock/HeroBlock";
import Features from "../Features/Features";
import Block from "../Block/Block";
import Card from "../Card/Card";
import Media from "../Media/Media";
import PolygonCard from "../PolygonCard/PolygonCard";
import HolidaysCard from "../HolidaysCard/HolidaysCard";
import ContactBlock from "../ContactBlock/ContactBlock";
import GameSignUpBlock from "../GameSignUpBlock/GameSignUpBlock";
import Footer from "../Footer/Footer";

import { maps, media, prices } from "../../constants";
import Divider from "../Divider/Divider";

const App = () => {
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [isTablet, setIsTablet] = useState<boolean>(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 769) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
      }

      if (window.innerWidth < 960) {
        setIsTablet(true);
      } else {
        setIsTablet(false);
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // useEffect(() => {
  //   const finishLoading = async () => {
  //     await document.fonts.ready;
  //     setIsLoading(false);
  //   };

  //   if (document.readyState === "complete") {
  //     finishLoading();
  //   } else {
  //     window.addEventListener("load", finishLoading, { once: true });
  //   }

  //   return () => {
  //     window.removeEventListener("load", finishLoading);
  //   };
  // }, []);
  return (
    <div className="application">
      <Header />
      <HeroBlock />
      <Features />
      <Block title="Игровые карты">
        <Swiper
          modules={[Autoplay, FreeMode]}
          slidesPerView={isMobile ? 2 : 3}
          spaceBetween={isMobile ? 400 : 5}
          freeMode={{
            enabled: true,
            momentum: false,
          }}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          loop={true}
          speed={4000}
        >
          {maps.map((map, i) => {
            return (
              <SwiperSlide>
                <Card
                  title={map.title}
                  numPlayers={map.numPlayers}
                  img={map.img}
                  key={i}
                />
              </SwiperSlide>
            );
          })}
        </Swiper>
      </Block>
      <Block title="Как это выглядит">
        <Swiper
          modules={[Autoplay, FreeMode]}
          slidesPerView={isMobile ? 2 : 3}
          spaceBetween={20}
          freeMode={{
            enabled: true,
            momentum: false,
          }}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            reverseDirection: true,
          }}
          loop={true}
          speed={4000}
        >
          {media.map((media, i) => {
            return (
              <SwiperSlide>
                <Media
                  media={media.src}
                  description={media.description}
                  key={i}
                />
              </SwiperSlide>
            );
          })}
        </Swiper>
      </Block>
      <Block title="Цены" vertical={isTablet && true}>
        {prices.map((price, i) => {
          return <PolygonCard {...price} key={i} />;
        })}
      </Block>
      <Divider orientation="horizontal" margin={4} />
      <HolidaysCard />
      <Block vertical={isTablet && true} title="Записаться на игру">
        <GameSignUpBlock />
        <Divider
          orientation={isTablet ? "horizontal" : "vertical"}
          margin={1}
        />
        <ContactBlock />
      </Block>
      <Footer />
    </div>
  );
};

export default App;
