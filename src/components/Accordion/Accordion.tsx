import "./Accordion.css";

export interface AccordionProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const Accordion = ({
  title = "Accordion",
  children,
  className = "",
}: AccordionProps) => {
  return (
    <div className={`accordion ${className}`}>
      <div className="accordion-header">
        <h3>{title}</h3>
      </div>

      <div className="accordion-content">
        {children}
      </div>
    </div>
  );
};

export default Accordion;