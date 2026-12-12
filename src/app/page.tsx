import {
  AiAgentsSection,
  ByTheNumbersSection,
  CaseStudiesSection,
  FaqSection,
  FinalCtaSection,
  GoogleReviewsSection,
  HeroSection,
  LogoMarqueeSection,
  MoreRoiSection,
  ServicesBentoSection,
  SystemsShowcaseSection,
  TechCertificationsSection,
  VideoTestimonialsSection,
  WhyUsSection,
} from "@/components/home";

export const revalidate = 86400;

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LogoMarqueeSection />
      <ByTheNumbersSection />
      <ServicesBentoSection />
      <MoreRoiSection />
      <CaseStudiesSection />
      <SystemsShowcaseSection />
      <WhyUsSection />
      <VideoTestimonialsSection />
      <GoogleReviewsSection />
      <AiAgentsSection />
      <TechCertificationsSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
