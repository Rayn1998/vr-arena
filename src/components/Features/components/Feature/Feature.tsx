const Feature = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => {
  return (
    <section className="feature">
      <img className="feature-image" />
      <h2 className="feature-title">{title}</h2>
      <p className="feature-description">{description}</p>
    </section>
  );
};
export default Feature;
