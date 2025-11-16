import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

const services = {
  "pixel-creative": {
    id: "pixel-creative",
    title: "Pixel Creative",
    description: "Transform your ideas into impactful visuals.",
    longDescription: "At Pixel Creative, we specialize in transforming your ideas into impactful visuals that resonate with your audience. Our team of expert designers combines creativity with strategic thinking to deliver designs that not only look stunning but also drive results. From brand identity to digital graphics, we bring your vision to life with precision and passion.",
    image: "/Our Services Images/infographie-BGKkHqy0.png",
    features: [
      "Brand Identity Design",
      "Logo Creation & Branding",
      "Digital Graphics & Illustrations",
      "Print Design Solutions",
      "Creative Consultation",
    ],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  "pixel-photo-lab": {
    id: "pixel-photo-lab",
    title: "Pixel Photo Lab",
    description: "The art of visual for the service of your vision.",
    longDescription: "Pixel Photo Lab is where the art of visual storytelling meets technical excellence. We capture moments that matter, creating stunning imagery that tells your story with authenticity and style. Whether it's product photography, portraits, or commercial shoots, our photographers bring a unique perspective to every project.",
    image: "/Our Services Images/photo-ISMwwD4-.png",
    features: [
      "Professional Photography",
      "Portrait Sessions",
      "Product Photography",
      "Commercial Shoots",
      "Photo Editing & Retouching",
    ],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M23 19C23 19.5304 22.7893 20.0391 22.4142 20.4142C22.0391 20.7893 21.5304 21 21 21H3C2.46957 21 1.96086 20.7893 1.58579 20.4142C1.21071 20.0391 1 19.5304 1 19V8C1 7.46957 1.21071 6.96086 1.58579 6.58579C1.96086 6.21071 2.46957 6 3 6H7L9 4H15L17 6H21C21.5304 6 22.0391 6.21071 22.4142 6.58579C22.7893 6.96086 23 7.46957 23 8V19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="13" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  "pixel-development": {
    id: "pixel-development",
    title: "Pixel Development",
    description: "Your partner in digital development.",
    longDescription: "Pixel Development is your trusted partner in bringing digital ideas to life. We build robust, scalable, and user-friendly web applications and websites that perform. Our development team combines cutting-edge technology with best practices to deliver solutions that exceed expectations.",
    image: "/Our Services Images/dev-DnTSd4uP.png",
    features: [
      "Web Development",
      "Custom Web Applications",
      "E-commerce Solutions",
      "API Development",
      "Maintenance & Support",
    ],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 3L4 7L8 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 21L20 17L16 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4 7H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  "pixel-advertisement": {
    id: "pixel-advertisement",
    title: "Pixel Advertisement",
    description: "Bring your brand to life and enhance your visibility to elevate your presence.",
    longDescription: "Pixel Advertisement helps you bring your brand to life and enhance your visibility in the marketplace. We create compelling advertising campaigns that connect with your target audience and drive engagement. From concept to execution, we ensure your message stands out and makes an impact.",
    image: "/Our Services Images/publicité-D5uR-PQk.png",
    features: [
      "Advertising Campaigns",
      "Brand Strategy",
      "Digital Marketing",
      "Social Media Advertising",
      "Creative Campaign Development",
    ],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M19 19L20 21L22 20L21 18L19 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  "wedding": {
    id: "wedding",
    title: "Wedding",
    description: "Capture your precious moments, as every single instant deserves to be preserved.",
    longDescription: "Your wedding day is one of the most important days of your life, and every moment deserves to be captured beautifully. Our wedding photography and videography services ensure that your precious memories are preserved with artistry and care. We specialize in creating timeless imagery that tells the story of your special day.",
    image: "/Our Services Images/wedding-BEA04BVJ.jpg",
    features: [
      "Wedding Photography",
      "Wedding Videography",
      "Engagement Sessions",
      "Pre-Wedding Shoots",
      "Album Design & Printing",
    ],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 4V20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  "pixel-sounds": {
    id: "pixel-sounds",
    title: "Pixel Sounds",
    description: "Experience the art of sound at your fingertips with your audio partner.",
    longDescription: "Pixel Sounds is your dedicated audio partner, bringing the art of sound to your projects. We provide professional audio production services including music composition, sound design, audio editing, and mixing. Whether you need background music, sound effects, or complete audio production, we deliver quality that elevates your content.",
    image: "/Our Services Images/audio-CsyRu-Gp.png",
    features: [
      "Audio Production",
      "Music Composition",
      "Sound Design",
      "Audio Editing & Mixing",
      "Voiceover Services",
    ],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 18V5L21 3V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="6" cy="18" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="18" cy="16" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
};

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }> | { id: string };
}) {
  // Handle both sync and async params (Next.js 15+ compatibility)
  const resolvedParams = await Promise.resolve(params);
  const service = services[resolvedParams.id as keyof typeof services];

  if (!service) {
    notFound();
  }

  return (
    <div className="page-shell">
      <Link href="/" className="back-link">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Back to Services
      </Link>

      <section className="service-detail-hero">
        {service.image && (
          <div className="service-detail-hero__background">
            <Image
              src={service.image}
              alt={service.title}
              fill
              className="service-detail-hero__bg-image"
              sizes="100vw"
              priority

            />
            <div className="service-detail-hero__overlay"></div>
          </div>
        )}
        
        <div className="service-detail-hero__container">
          <div className="service-detail-hero__content">
            <div className="service-detail-hero__icon-box">
            <Image
                src="/pixel.svg"
                alt="Pixel Studio"
                width={400}
                height={190}
                priority
              />
            </div>
            
            <h1 className="service-detail-hero__title">
              <span className="service-detail-hero__title-accent">{service.title.split(' ')[0]}</span>
              <span className="service-detail-hero__title-rest"> {service.title.split(' ').slice(1).join(' ')}</span>
            </h1>
            
            <p className="service-detail-hero__description">{service.description}</p>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-1 bg-gradient-to-r from-[#f18a27] to-[#e8591b] rounded-full"></div>
          <h2 className="text-3xl font-bold">About This Service</h2>
        </div>
        <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300 max-w-4xl">
          {service.longDescription}
        </p>
      </section>

      <section className="page-section">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-1 bg-gradient-to-r from-[#f18a27] to-[#e8591b] rounded-full"></div>
          <h2 className="text-3xl font-bold">What We Offer</h2>
        </div>
        <div className="service-features">
          {service.features.map((feature, index) => (
            <div key={index} className="service-feature">
              <div className="service-feature__icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="page-section">
        <div className="service-detail-cta-card">
          <div className="service-detail-cta-card__content">
            <h3 className="text-2xl font-bold mb-3">Ready to Get Started?</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Let&rsquo;s discuss how <span className="text-[#f18a27] font-semibold">{service.title}</span> can help bring your vision to life.
              Get in touch with us to learn more about our services and pricing.
            </p>
            <div className="cta-group">
              <a className="button" href="mailto:hello@pixelstudio.com">
                Contact Us
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-2">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <Link className="button-secondary" href="/">
                View All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

