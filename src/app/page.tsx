"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import TextAbout from '@/components/sections/about/TextAbout';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import ContactText from '@/components/sections/contact/ContactText';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Award, Briefcase, Calendar, Code, Eye, Github, Instagram, Lightbulb, Linkedin, MessageSquare, Palette, Star, Target, TrendingUp, Twitter, Users, Zap, CheckCircle, Sparkles, Bug, Layout, BarChart, Rocket } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="medium"
      sizing="medium"
      background="circleGradient"
      cardStyle="layered-gradient"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Webild"
          navItems={[
            { name: "Services", id: "features" },
            { name: "Process", id: "process" },
            { name: "Work", id: "testimonials" }
          ]}
          button={{ text: "Get Started", href: "#contact" }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Creative Solutions That Drive Results"
          description="We craft digital experiences that increase conversions by 45% and accelerate time-to-market by 3x. From concept to launch, we partner with forward-thinking brands to deliver measurable business impact."
          tag="Award-Winning Agency"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{ variant: "glowing-orb" }}
          kpis={[
            { value: "150+", label: "Projects Delivered" },
            { value: "98%", label: "Client Satisfaction" },
            { value: "12 Yrs", label: "Industry Experience" }
          ]}
          enableKpiAnimation={true}
          buttons={[
            { text: "View Our Work", href: "#testimonials" },
            { text: "Start Project", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/happy-young-colleagues-office-coworking_171337-17719.jpg"
          imageAlt="Creative agency team collaboration"
          mediaAnimation="slide-up"
          imagePosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          tag="About Us"
          tagIcon={Target}
          tagAnimation="slide-up"
          title="We believe in the power of great design to solve complex problems and create meaningful connections between brands and their audiences."
          buttons={[
            { text: "Learn More", href: "#process" }
          ]}
          buttonAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardNineteen
          title="Our Core Services"
          description="We specialize in crafting digital experiences that elevate your brand and engage your audience"
          tag="What We Offer"
          tagIcon={Zap}
          tagAnimation="slide-up"
          features={[
            {
              id: 1,
              tag: "Strategy",              title: "Discovery & Strategy",              subtitle: "Building your digital foundation",              description: "We dive deep into understanding your business, audience, and competitive landscape. Our strategic approach ensures every design and development decision aligns with your goals and drives measurable results.",              imageSrc: "http://img.b2bpic.net/free-photo/executives-looking-new-strategy_1098-1869.jpg?_wi=1",              imageAlt: "Strategic planning session"
            },
            {
              id: 2,
              tag: "Design",              title: "Design Excellence",              subtitle: "Crafting beautiful experiences",              description: "Our award-winning design team creates visually stunning interfaces that are intuitive and accessible. We combine aesthetics with functionality to deliver designs that captivate and convert.",              imageSrc: "http://img.b2bpic.net/free-photo/top-view-man-working-desk_23-2149930935.jpg?_wi=1",              imageAlt: "Web design showcase"
            },
            {
              id: 3,
              tag: "Development",              title: "Development & Tech",              subtitle: "Building robust solutions",              description: "We build scalable, performant web applications using cutting-edge technologies. Our developers ensure clean code, optimal performance, and seamless user experiences across all devices.",              imageSrc: "http://img.b2bpic.net/free-photo/programming-software-code-application-technology-concept_53876-123931.jpg?_wi=1",              imageAlt: "Development workspace"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={true}
          buttons={[
            { text: "Explore Services", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardOne
          title="Our Impact By The Numbers"
          description="Real results from real partnerships with forward-thinking brands"
          tag="Success Stories"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          metrics={[
            { id: "1", value: "150", title: "Projects", description: "Successfully delivered across diverse industries", icon: Briefcase },
            { id: "2", value: "98", title: "Satisfaction", description: "Client satisfaction rate and retention", icon: Star },
            { id: "3", value: "45", title: "Awards", description: "Industry recognition for excellence", icon: Award },
            { id: "4", value: "12", title: "Years", description: "Of creative innovation and growth", icon: Calendar }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[
            { text: "View Case Studies", href: "#testimonials" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFive
          title="What Our Clients Say"
          description="Hear from brands we've transformed and inspired"
          tag="Client Testimonials"
          tagIcon={MessageSquare}
          tagAnimation="slide-up"
          testimonials={[
            {
              id: "1",              name: "Sarah Chen, CEO of TechVenture",              date: "Date: 15 November 2024",              title: "Transformed Our Digital Presence",              quote: "Webild didn't just build us a website—they fundamentally transformed how we connect with our customers. The strategic approach, attention to detail, and commitment to excellence was evident throughout the entire process.",              tag: "Enterprise",              avatarSrc: "http://img.b2bpic.net/free-photo/smiling-young-businessman-suit-looking-camera-meeting_1163-4654.jpg",              avatarAlt: "Sarah Chen",              imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-businessman-suit-looking-camera-meeting_1163-4654.jpg?_wi=1"
            },
            {
              id: "2",              name: "Marcus Johnson, Founder of EcoStart",              date: "Date: 22 October 2024",              title: "Exceeded All Our Expectations",              quote: "Working with this team was refreshing. They listened to our vision, challenged our assumptions in the best way, and delivered a product that not only looked amazing but performed beautifully. Our conversion rates increased by 45%.",              tag: "Startup",              avatarSrc: "http://img.b2bpic.net/free-photo/smiling-young-businessman-suit-looking-camera-meeting_1163-4654.jpg",              avatarAlt: "Marcus Johnson",              imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-businessman-suit-looking-camera-meeting_1163-4654.jpg?_wi=2"
            },
            {
              id: "3",              name: "Elena Rodriguez, CMO of GlobalBrand Co",              date: "Date: 8 September 2024",              title: "Creative Excellence and Partnership",              quote: "The team at Webild brings together strategic thinking and creative brilliance. They didn't just execute—they partnered with us as true collaborators. The results speak for themselves with significant growth in brand engagement.",              tag: "Enterprise",              avatarSrc: "http://img.b2bpic.net/free-photo/smiling-young-businessman-suit-looking-camera-meeting_1163-4654.jpg",              avatarAlt: "Elena Rodriguez",              imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-businessman-suit-looking-camera-meeting_1163-4654.jpg?_wi=3"
            },
            {
              id: "4",              name: "David Park, Director of FinanceFlow",              date: "Date: 12 August 2024",              title: "Professional, Reliable, Exceptional",              quote: "From the initial consultation to post-launch support, everything was handled with professionalism and expertise. The website they built is not only beautiful but also perfectly aligned with our brand values and business objectives.",              tag: "SMB",              avatarSrc: "http://img.b2bpic.net/free-photo/smiling-young-businessman-suit-looking-camera-meeting_1163-4654.jpg",              avatarAlt: "David Park",              imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-businessman-suit-looking-camera-meeting_1163-4654.jpg?_wi=4"
            },
            {
              id: "5",              name: "Amara Williams, VP of CreativeShop",              date: "Date: 5 July 2024",              title: "Game-Changing Partnership",              quote: "Webild brought fresh perspectives and deep expertise to our project. The collaborative process was smooth, transparent, and focused on results. We couldn't be happier with the outcome and the ongoing support.",              tag: "Enterprise",              avatarSrc: "http://img.b2bpic.net/free-photo/smiling-young-businessman-suit-looking-camera-meeting_1163-4654.jpg",              avatarAlt: "Amara Williams",              imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-businessman-suit-looking-camera-meeting_1163-4654.jpg?_wi=5"
            },
            {
              id: "6",              name: "James Mitchell, Founder of MediaNext",              date: "Date: 18 June 2024",              title: "Innovation Meets Execution",              quote: "The team understood our vision instantly and executed flawlessly. The attention to detail, the proactive problem-solving, and the commitment to delivering excellence set them apart. Highly recommend for any ambitious project.",              tag: "Growth Stage",              avatarSrc: "http://img.b2bpic.net/free-photo/smiling-young-businessman-suit-looking-camera-meeting_1163-4654.jpg",              avatarAlt: "James Mitchell",              imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-businessman-suit-looking-camera-meeting_1163-4654.jpg?_wi=6"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={true}
          buttons={[
            { text: "See More Work", href: "#process" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="process" data-section="process">
        <FeatureCardTen
          title="Our Proven Process"
          description="We follow a structured methodology to ensure every project is delivered on time, on budget, and exceeding expectations"
          tag="How We Work"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          features={[
            {
              id: "1",              title: "Discovery & Planning",              description: "We begin by understanding your business, goals, and audience. Through discovery workshops and research, we create a strategic roadmap that guides all subsequent work.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/executives-looking-new-strategy_1098-1869.jpg?_wi=2" },
              items: [
                { icon: Users, text: "Stakeholder interviews" },
                { icon: Lightbulb, text: "Ideation workshops" },
                { icon: Target, text: "Goal definition" }
              ],
              reverse: false
            },
            {
              id: "2",              title: "Design & Strategy",              description: "Our design team creates compelling wireframes and high-fidelity designs that bring your vision to life. We focus on user experience, accessibility, and conversion optimization.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/top-view-man-working-desk_23-2149930935.jpg?_wi=2" },
              items: [
                { icon: Palette, text: "Visual design" },
                { icon: Layout, text: "UX/UI optimization" },
                { icon: Eye, text: "Design review" }
              ],
              reverse: true
            },
            {
              id: "3",              title: "Development & Testing",              description: "Our developers build robust, performant solutions using modern technologies. We implement comprehensive testing to ensure quality, security, and optimal performance across all devices.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/programming-software-code-application-technology-concept_53876-123931.jpg?_wi=2" },
              items: [
                { icon: Code, text: "Full-stack development" },
                { icon: Bug, text: "QA testing" },
                { icon: Zap, text: "Performance optimization" }
              ],
              reverse: false
            },
            {
              id: "4",              title: "Launch & Growth",              description: "We deploy your project with precision and provide ongoing support. We monitor performance, gather analytics, and continuously optimize for better results.",              media: { imageSrc: "http://img.b2bpic.net/free-vector/team-building-rocket-background_52683-7577.jpg" },
              items: [
                { icon: Rocket, text: "Strategic launch" },
                { icon: BarChart, text: "Analytics setup" },
                { icon: TrendingUp, text: "Growth optimization" }
              ],
              reverse: true
            }
          ]}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
          buttons={[
            { text: "Start Your Project", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to transform your vision into a powerful digital experience? Let's create something extraordinary together. Get in touch with our team today."
          animationType="entrance-slide"
          background={{ variant: "sparkles-gradient" }}
          buttons={[
            { text: "Book Free Consultation (30 mins)", href: "mailto:hello@webild.io" },
            { text: "View Portfolio", href: "#testimonials" }
          ]}
          useInvertedBackground={true}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Webild"
          copyrightText="© 2025 Webild Creative Agency. All rights reserved."
          socialLinks={[
            { icon: Twitter, href: "https://twitter.com/webild", ariaLabel: "Twitter" },
            { icon: Linkedin, href: "https://linkedin.com/company/webild", ariaLabel: "LinkedIn" },
            { icon: Instagram, href: "https://instagram.com/webild", ariaLabel: "Instagram" },
            { icon: Github, href: "https://github.com/webild", ariaLabel: "GitHub" }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
