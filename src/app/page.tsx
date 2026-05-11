"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import TextAbout from '@/components/sections/about/TextAbout';
import { TrendingUp, Users, Video } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="mediumLargeSizeMediumTitles"
        background="aurora"
        cardStyle="gradient-radial"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Features",
          id: "features",
        },
        {
          name: "How it Works",
          id: "about",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
      ]}
      brandName="ViralClip AI"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "plain",
      }}
      title="Turn Long Videos Into Viral Clips with AI"
      description="Just paste your YouTube link and our AI automatically captures the most engaging viral moments, edited perfectly for Shorts and Reels."
      tag="AI-Powered Clipping"
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-home-office-using-ai-software-turning-text-prompt-into-photos_482257-120282.jpg",
          imageAlt: "AI Analysis Dashboard",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/phone-16-pro-max-gold_187299-46101.jpg",
          imageAlt: "Viral Clip Preview",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/video-creator-woman-editing-music-video-dual-monitors-agency-studio_482257-119068.jpg",
          imageAlt: "Smart Detection AI",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-content-creator-girl-editing-video-her-laptop-working-from-home_1268-17373.jpg",
          imageAlt: "Young creator editing",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/videographer-home-office-doing-video-montage-using-specialized-software_482257-118988.jpg",
          imageAlt: "Videographer in home office",
        },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Smart Scene Detection",
          description: "AI identifies key hooks and viral moments from your long-form videos.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-abstract-communications-background-with-flowing-cyber-particles_1048-12671.jpg",
          buttonIcon: "Zap",
        },
        {
          title: "Lightning Fast",
          description: "Generate high-quality short-form clips in seconds, not hours.",
          imageSrc: "http://img.b2bpic.net/free-photo/paper-craft-art-uploading-cloud_53876-75079.jpg",
          buttonIcon: "Clock",
        },
        {
          title: "Crystal Clear Quality",
          description: "Export in 4K resolution optimized for all major social media platforms.",
          imageSrc: "http://img.b2bpic.net/free-photo/view-computer-monitor-display_23-2150757395.jpg",
          buttonIcon: "Monitor",
        },
        {
          title: "Cloud Storage",
          description: "Manage your library and downloads seamlessly from our secure cloud platform.",
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-web-user-meeting-with-workmates-video-call-remotely_482257-121399.jpg",
          buttonIcon: "Cloud",
        },
      ]}
      title="Smart Tools for Creators"
      description="Everything you need to automate your content workflow."
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      title="How Our AI Works for You"
      buttons={[
        {
          text: "Get Started",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          icon: Users,
          title: "Active Creators",
          value: "10k+",
        },
        {
          id: "m2",
          icon: Video,
          title: "Clips Generated",
          value: "500k+",
        },
        {
          id: "m3",
          icon: TrendingUp,
          title: "Avg Engagement",
          value: "95%",
        },
      ]}
      title="Impact by the Numbers"
      description="See why top creators choose ViralClip AI."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          handle: "@sarah_tech",
          testimonial: "ViralClip AI saved me hours of editing time every week. The clips are perfect!",
          imageSrc: "http://img.b2bpic.net/free-photo/blogger_23-2148349544.jpg",
        },
        {
          id: "2",
          name: "Michael B.",
          handle: "@mike_films",
          testimonial: "Game changer for my gaming channel. The viral moments it picks are spot-on.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-content-pretty-businesswoman-glasses_1262-1740.jpg",
        },
        {
          id: "3",
          name: "Emily R.",
          handle: "@emily_vlogs",
          testimonial: "So intuitive and fast. My views have grown by 30% since using this.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-attractive-pensive-man-checkeret-blazer-sunglasses-red-blue-lights_613910-21595.jpg",
        },
        {
          id: "4",
          name: "David K.",
          handle: "@david_growth",
          testimonial: "Finally, a tool that actually understands content hooks. Incredible AI.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-lawyer-portrait_23-2151202433.jpg",
        },
        {
          id: "5",
          name: "Julia M.",
          handle: "@julia_styles",
          testimonial: "I can't imagine my workflow without this now. Simple, clean, effective.",
          imageSrc: "http://img.b2bpic.net/free-photo/joyful-woman-black-jacket-liking-lip-posing-isolated-background-charming-lady-dark-suit-smiling-white-backdrop_197531-18516.jpg",
        },
      ]}
      title="Creators Love Us"
      description="See how ViralClip AI is transforming content workflows."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          badge: "Starter",
          price: "$19/mo",
          subtitle: "Great for small creators",
          features: [
            "10 clips/mo",
            "Standard Quality",
            "Email Support",
          ],
        },
        {
          id: "pro",
          badge: "Pro",
          price: "$49/mo",
          subtitle: "Best for power users",
          features: [
            "50 clips/mo",
            "4K Quality",
            "Priority Support",
          ],
        },
        {
          id: "enterprise",
          badge: "Enterprise",
          price: "$199/mo",
          subtitle: "For agencies & media",
          features: [
            "Unlimited clips",
            "Custom Branding",
            "Dedicated Manager",
          ],
        },
      ]}
      title="Choose Your Clipping Plan"
      description="Unlock the full power of AI-assisted content creation."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "How does it work?",
          content: "Paste your URL, our AI analyzes it, finds viral moments, and delivers your clips.",
        },
        {
          id: "q2",
          title: "Can I edit the clips?",
          content: "Yes, our editor lets you fine-tune the trim and overlays after the AI generates them.",
        },
        {
          id: "q3",
          title: "What platforms are supported?",
          content: "TikTok, Instagram Reels, YouTube Shorts, and Snapchat Spotlight.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Have questions? We've got answers."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get Started"
      title="Ready to Go Viral?"
      description="Join thousands of creators automating their content workflow today."
      buttons={[
        {
          text: "Join ViralClip AI",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="ViralClip AI"
      columns={[
        {
          title: "Product",
          items: [
            {
              label: "Features",
              href: "#",
            },
            {
              label: "Pricing",
              href: "#",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "Help Center",
              href: "#",
            },
            {
              label: "Community",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
