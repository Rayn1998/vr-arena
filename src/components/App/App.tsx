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
import Footer from "../Footer/Footer";

import { maps, media, prices } from "../../constants";
import Divider from "../Divider/Divider";

const App = () => {
  return (
    <div className="application">
      <Header />
      <HeroBlock />
      <Features />
      <Block title="Игровые карты">
        <Swiper
          modules={[Autoplay, FreeMode]}
          slidesPerView={3}
          spaceBetween={5}
          pagination={{ clickable: true }}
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
          slidesPerView={3}
          spaceBetween={5}
          pagination={{ clickable: true }}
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
      <Block title="Цены">
        {prices.map((price, i) => {
          return <PolygonCard {...price} key={i} />;
        })}
        <Divider />
        <HolidaysCard />
      </Block>
      <ContactBlock />
      <Footer />
    </div>
  );
};

export default App;
