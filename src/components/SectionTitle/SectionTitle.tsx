interface SectionTitleProps {
  children: React.ReactNode;
  className?: string;
  size?: "large" | "medium" | "small";
}

const SectionTitle = ({
  children,
  className = "",
  size = "large",
}: SectionTitleProps) => {
  return (
    <h2 className={`section-title section-title--${size} ${className}`}>
      {children}
    </h2>
  );
};

export default SectionTitle;
