const Feature = ({
  title,
  description,
  image,
}: {
  title: string;
  description: string;
  image: string;
}) => {
  return (
    <section className="feature">
      <img className="feature-image" src={image} alt={description} />
      <div className="feature-text-block">
        <h2 className="feature-title">{title}</h2>
        <p className="feature-description">{description}</p>
      </div>
    </section>
  );
};
export default Feature;
