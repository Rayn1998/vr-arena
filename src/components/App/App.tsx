import Header from "../Header/Header";
import HeroBlock from "../HeroBlock/HeroBlock";
import Features from "../Features/Features";
import Block from "../Block/Block";
import Card from "../Card/Card";

import { maps } from "../../constants";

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
      <Block title="Как это выглядит"></Block>
      <Block title="Цены"></Block>
      <Block title="Записаться на игру"></Block>
    </div>
  );
};

export default App;
