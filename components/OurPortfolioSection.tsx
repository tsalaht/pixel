import Link from "next/link";

const PORTFOLIO_SERVICES = [
  "Photo",
  "Menu",
  "Printing",
  "Wedding",
  "Graphic Design",
  "Video",
  "Websites",
];

const SOFTWARE_TOOLS = [
  { name: "Photoshop", abbr: "Ps", color: "#31A8FF" },
  { name: "Lightroom", abbr: "LrC", color: "#31A8FF" },
  { name: "Illustrator", abbr: "Ai", color: "#FF9A00" },
  { name: "After Effects", abbr: "Ae", color: "#9999FF" },
  { name: "Premiere Pro", abbr: "Pr", color: "#9999FF" },
  { name: "DaVinci Resolve", abbr: "DR", color: "#FF0000" },
  { name: "Figma", abbr: "Figma", color: "#F24E1E" },
  { name: "VS Code", abbr: "VS", color: "#007ACC" },
];

export default function OurPortfolioSection() {
  return (
    <section className="portfolio-section">
      <div className="portfolio-section__background">
        <div className="portfolio-section__dots"></div>
        <div className="portfolio-section__lines"></div>
      </div>
      
      <div className="portfolio-section__container">
        <div className="portfolio-section__left">
          <h2 className="portfolio-section__title">Our Portfolio</h2>
          
          <div className="portfolio-section__services">
            <div className="portfolio-section__services-column">
              {PORTFOLIO_SERVICES.slice(0, 4).map((service, index) => (
                <div key={index} className="portfolio-section__service-item">
                  <div className="portfolio-section__service-icon">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span>{service}</span>
                </div>
              ))}
            </div>
            <div className="portfolio-section__services-column">
              {PORTFOLIO_SERVICES.slice(4).map((service, index) => (
                <div key={index + 4} className="portfolio-section__service-item">
                  <div className="portfolio-section__service-icon">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span>{service}</span>
                </div>
              ))}
            </div>
          </div>
          
          <Link href="/portfolio" className="portfolio-section__button">
            PORTFOLIO
          </Link>
        </div>
        
        <div className="portfolio-section__right">
          <div className="portfolio-section__software-diagram">
            <div className="portfolio-section__center-logo">
              <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 10L85 30V70L50 90L15 70V30L50 10Z" fill="#F18A27" stroke="#F18A27" strokeWidth="2"/>
                <path d="M50 30L70 40V60L50 70L30 60V40L50 30Z" fill="white"/>
              </svg>
            </div>
            
            {SOFTWARE_TOOLS.map((tool, index) => {
              const angle = (index * 360) / SOFTWARE_TOOLS.length - 90; // Start from top
              const radius = 140;
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius;
              
              // Calculate line angle
              const lineAngle = angle + 180;
              
              return (
                <div
                  key={tool.name}
                  className="portfolio-section__software-item"
                  style={{
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                  }}
                >
                  <div 
                    className="portfolio-section__software-line"
                    style={{
                      transform: `rotate(${lineAngle}deg)`,
                      transformOrigin: 'right center',
                    }}
                  ></div>
                  <div className="portfolio-section__software-icon" style={{ backgroundColor: tool.color }}>
                    <span>{tool.abbr}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

