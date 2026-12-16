/* Hallmark · component: section:projects · genre: editorial · theme: monochrome
 * states: default · hover · focus · active · disabled · loading · error · success
 * contrast: pass (46–50)
 */

import React from "react";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import ProjectCard from "../components/ProjectCard";

import gemmacodeLaptop from "../assets/gemmacode laptop.webp";
import gemmacodeMobile from "../assets/gemmacode mobile.webp";
import plantleyLaptop from "../assets/plantley laptop.webp";
import plantleyMobile from "../assets/plantley mobile.webp";
import veyloraLaptop from "../assets/veylora laptop.webp";
import veyloraMobile from "../assets/veylora mobile.webp";
import steelgrooveLaptop from "../assets/steelgroove laptop.webp";
import steelgrooveMobile from "../assets/steelgroove mobile.webp";
import aurabydassyLaptop from "../assets/aurabydassy laptop.webp";
import aurabydassyMobile from "../assets/aurabydassy mobile.webp";
import nexusLaptop from "../assets/nexusevent laptop.webp";
import nexusMobile from "../assets/nexusevents mobile.webp";

interface ProjectProps {
  projectsRef: React.RefObject<HTMLDivElement | null>;
}

const Projects: React.FC<ProjectProps> = ({ projectsRef }) => {
  const projectData = [
    {
      title: "Auth System",
      description:
        "Built a reusable Django REST authentication system with email verification, password reset, TOTP-based MFA, and backup codes. Added hashed refresh-token rotation with reuse detection, session revocation, brute-force lockouts, and auditable login events to make authentication safer to integrate across applications.",
      hasMockup: false,
      highlights: [
        "TOTP MFA & Backup Code Generation",
        "Refresh Token Rotation & Reuse Detection",
        "Brute-Force Lockout & Rate Limiting",
        "Full Security Login Audit Trails",
      ],
      projectUrl: "https://github.com/FavourDarasimi/Auth-System.git",
      techStack: ["Python", "Django", "Django REST Framework"],
      featured: true,
    },
    {
      title: "GemmaCode",
      description:
        "Built a full-stack AI coding assistant with a Next.js chat interface, Django API, and Google Gemma. Implemented streamed model responses, persistent conversation history, code rendering, and Google/GitHub OAuth so users can return to previous coding sessions.",
      imageUrl: [gemmacodeLaptop, gemmacodeMobile],
      liveUrl: "https://gemma-code-frontend.vercel.app/",
      frontendUrl: "https://github.com/FavourDarasimi/Gemma-Code-Frontend.git",
      backendUrl: "https://github.com/FavourDarasimi/Gemma-Code-Backend.git",
      techStack: ["Next.js", "TypeScript", "Django REST Framework", "Google Gemma"],
      featured: true,
    },
    {
      title: "Notification System",
      description:
        "Built an asynchronous notification service with Django, Celery, Redis, and Pusher for in-app and email delivery. Added idempotent event creation, channel-specific delivery tracking, configurable user preferences, exponential-backoff retries for email tasks, scheduled daily digests, and automatic cleanup of old notifications.",
      hasMockup: false,
      highlights: [
        "Celery & Redis Distributed Task Queue",
        "Exponential Backoff & Automatic Retries",
        "Idempotency Keys (Prevent Duplicate Delivery)",
        "Pusher Websockets & Scheduled Digest Mail",
      ],
      projectUrl: "https://github.com/FavourDarasimi/Notification-System.git",
      techStack: ["Python", "Django", "Django REST Framework", "Celery", "Redis", "Pusher"],
      featured: true,
    },
    {
      title: "Plantley",
      description:
        "Built a tomato-leaf diagnosis app that accepts uploaded or camera-captured images and sends them to a Django API running a TensorFlow/Keras classifier. Returns the predicted disease class and confidence in a mobile-friendly results flow, helping growers quickly assess possible plant disease.",
      imageUrl: [plantleyLaptop, plantleyMobile],
      liveUrl: "http://plantley.vercel.app/",
      frontendUrl: "https://github.com/FavourDarasimi/Plantley.git",
      backendUrl: "https://github.com/FavourDarasimi/Plantley-Backend.git",
      techStack: ["Next.js", "TypeScript", "Django REST Framework", "TensorFlow/Keras"],
      featured: true,
    },
    {
      title: "Veylora Interiors",
      description:
        "Built a multi-page portfolio for an interior design studio, with browsable services and project case studies. Added side-by-side before-and-after comparisons, project detail pages, testimonials, and consultation and contact forms to help prospective clients explore the work and make an inquiry.",
      imageUrl: [veyloraLaptop, veyloraMobile],
      liveUrl: "https://veylora-interiors.vercel.app/",
      projectUrl: "https://github.com/FavourDarasimi/Veylora-Interiors.git",
      techStack: ["TypeScript", "Next.js", "Tailwind CSS", "Framer Motion"],
      featured: true,
    },
    {
      title: "Steel Groove Construction",
      description:
        "Created a responsive construction-company website that presents its services, project gallery, and delivery process. Added dedicated process and work sections, testimonials, and a contact page so prospective clients can review the company's capabilities and get in touch.",
      imageUrl: [steelgrooveLaptop, steelgrooveMobile],
      liveUrl: "http://steel-groove-construction.vercel.app/",
      projectUrl: "https://github.com/FavourDarasimi/Steel-Groove-Construction",
      techStack: ["TypeScript", "Next.js", "Tailwind CSS", "Framer Motion"],
      featured: true,
    },
    {
      title: "Nexus Events",
      description:
        "Built a five-page event-planning website spanning home, about, services, gallery, and contact. Added a category-filtered gallery with image lightbox navigation, animated transitions, and an inquiry form for event details so visitors can explore services and past event concepts.",
      imageUrl: [nexusLaptop, nexusMobile],
      liveUrl: "https://nexus-events.pxxl.run/",
      projectUrl: "https://github.com/FavourDarasimi/Nexus-Events.git",
      techStack: ["TypeScript", "Next.js", "Tailwind CSS", "Framer Motion"],
      featured: true,
    },
    {
      title: "AuraByDassy",
      description:
        "Built a fashion storefront and admin dashboard backed by Supabase for product and category management. Added a searchable, paginated catalog, product image uploads, inventory controls, and a shopping cart with WhatsApp order handoff.",
      imageUrl: [aurabydassyLaptop, aurabydassyMobile],
      liveUrl: "http://aurabydassy.shop/",
      projectUrl: "https://github.com/FavourDarasimi/AuraByDassy",
      techStack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
      featured: true,
    },
  ];

  const otherProjects = [
    {
      title: "Velion",
      description:
        "Built a responsive dealership site with a filterable vehicle collection and detail dialogs. Added an interactive financing calculator, test-drive booking flow, and trade-in valuation form to guide shoppers from browsing to inquiry.",
      hasMockup: false,
      highlights: [
        "Filterable Collection by Body Type",
        "Showroom with Car Detail Dialogs",
        "Financing Calculator & Trade-In Estimator",
        "Dark/Light Mode + GSAP Scroll Animations",
      ],
      liveUrl: "https://velion-dun.vercel.app/",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP"],
      tag: "Other Project",
    },
    {
      title: "MockDrop",
      description:
        "Built a developer tool that turns a JSON object or array into a shareable REST endpoint. Implemented Redis-backed 24-hour expiry, configurable 200/404/500 responses, CORS-enabled reads, payload validation, and IP-based rate limiting for API testing.",
      hasMockup: false,
      highlights: [
        "Paste JSON → Live GET Endpoint",
        "Status-Code Simulation (200 / 404 / 500)",
        "Redis TTL Expiry (24h) + Rate Limiting",
        "CORS-Enabled + One-Click Copy",
      ],
      liveUrl: "https://mockdrop.pxxl.click/",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Redis", "nanoid"],
      tag: "Other Project",
    },
  ];

  return (
    <section ref={projectsRef} className="py-16 sm:py-24 px-4 sm:px-6 md:px-8">
      <SectionHeader
        index="04"
        label="Selected Work"
        title="Featured Projects"
        deck="A showcase of my recent production applications, demonstrating technical depth across modern frontend frameworks, backend API engineering, and responsive user experiences."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10 sm:mt-14">
        {projectData.map(
          (project, index) =>
            project.featured && (
              <ProjectCard
                key={index}
                number={`4.${index + 1}`}
                title={project.title}
                description={project.description}
                imageUrl={project.imageUrl}
                projectUrl={project.projectUrl}
                frontendUrl={project.frontendUrl}
                backendUrl={project.backendUrl}
                liveUrl={project.liveUrl}
                techStack={project.techStack}
                hasMockup={project.hasMockup}
                highlights={project.highlights}
              />
            )
        )}
      </div>

      <div className="mt-16 sm:mt-20">
        <Reveal>
          <div className="flex items-baseline gap-4 border-b border-rule pb-3">
            <span className="font-mono text-xs text-ink-soft">05</span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-ink-soft font-medium">
              More Builds
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight mt-6">
            Other Projects
          </h3>
          <p className="text-sm leading-relaxed text-ink-soft max-w-[58ch] mt-3">
            Additional builds and experiments, shipped live without full
            case-study mockups.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
          {otherProjects.map((project, index) => (
            <ProjectCard
              key={`other-${index}`}
              number={`5.${index + 1}`}
              title={project.title}
              description={project.description}
              liveUrl={project.liveUrl}
              techStack={project.techStack}
              hasMockup={project.hasMockup}
              highlights={project.highlights}
              tag={project.tag}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
