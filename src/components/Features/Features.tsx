import Feature from "./components/Feature/Feature";
import { features } from "../../constants";

const Features = () => {
  return (
    <div className="features">
      {features.map((feature, i) => {
        return (
          <Feature
            title={feature.title}
            description={feature.description}
            image={feature.icon}
            key={i}
          />
        );
      })}
    </div>
  );
};

export default Features;
