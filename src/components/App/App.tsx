import Header from "../Header/Header";
import HeroBlock from "../HeroBlock/HeroBlock";
import Features from "../Features/Features";
import Block from "../Block/Block";
import Card from "../Card/Card";
import Media from "../Media/Media";
import PolygonCard from "../PolygonCard/PolygonCard";

import { maps, media, prices } from "../../constants";
import Divider from "../Divider/Divider";

const App = () => {
  return (
    <div className="application">
      <Header />
      <HeroBlock />
      <Features />
      <Block title="Игровые карты">
        {maps.map((map, i) => {
          return (
            <Card
              title={map.title}
              numPlayers={map.numPlayers}
              img={map.img}
              key={i}
            />
          );
        })}
      </Block>
      <Block title="Как это выглядит">
        {media.map((media, i) => {
          return (
            <Media media={media.src} description={media.description} key={i} />
          );
        })}
        {/* {maps.map((map, i) => {
          return (
            <Card
              title={map.title}
              numPlayers={map.numPlayers}
              img={map.img}
              key={i}
            />
          );
        })} */}
      </Block>
      <Block title="Цены">
        {prices.map((price, i) => {
          return <PolygonCard {...price} key={i} />;
        })}
        <Divider />
      </Block>
      <Block title="Записаться на игру"></Block>
    </div>
  );
};

export default App;
