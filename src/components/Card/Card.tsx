const Card = ({
  title,
  numPlayers,
  img,
}: {
  title: string;
  numPlayers: string;
  img: string;
}) => {
  return (
    <div className="card">
      <div className="card_inner">
        <img src={img} />
        <div className="card_info">
          <h2 className="card-title">{title}</h2>
          <p>{numPlayers} игроков</p>
        </div>
      </div>
    </div>
  );
};

export default Card;
