interface IPolygonCard {
  title: string;
  numPlayers: string;
  price: string;
  isRed: boolean;
}

const PolygonCard = (cardInfo: IPolygonCard) => {
  const { title, numPlayers, price, isRed } = cardInfo;
  console.log(isRed);
  return (
    <>
      <div className={isRed ? "polygoncard-glow-red " : "polygoncard-glow"}>
        {isRed && <p className="polygoncard-popular">Популярный</p>}
        <div className={isRed ? "polygoncard-inner-red" : "polygoncard-inner"}>
          <div
            className={
              isRed ? "polygoncard-background-red" : "polygoncard-background"
            }
          ></div>
          <div className="polygoncard-text">
            <h2 className="polygoncard-title">{title}</h2>
            <p className="polygoncard-players">{numPlayers}</p>
            <p className="polygoncard-price">{price}</p>
            <p className="polygoncard-bottomtext">с человека</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default PolygonCard;
