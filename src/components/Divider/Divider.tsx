interface IDivider {
  orientation: "horizontal" | "vertical";
  margin: number;
}

const Divider = ({ orientation, margin }: IDivider) => {
  return (
    <div
      className={
        orientation === "horizontal"
          ? "horizontal" + " " + "divider"
          : "vertical" + " " + "divider"
      }
      style={{
        margin:
          orientation === "vertical" ? `0 ${margin}rem` : `${margin}rem 0`,
      }}
    ></div>
  );
};

export default Divider;
