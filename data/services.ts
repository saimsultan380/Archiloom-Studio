import type { IconName } from "@/components/Icon";

export const serviceIds = [
  "architecture-design",
  "revit-drafting",
  "permit-sets",
  "modeling-rendering",
  "interior-design",
] as const;

export type ServiceId = (typeof serviceIds)[number];

export type ServiceDetail = {
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  description: string;
  heroImage: string;
  offeringsTitle: string;
  offeringsSubtitle?: string;
  offerings: Array<{ title: string; body?: string; icon: IconName }>;
  processTitle: string;
  processSteps: Array<{ step: string; title: string; body?: string }>;
  reasons: Array<{ title: string; icon: IconName }>;
};

export type Service = {
  id: ServiceId;
  number: string;
  title: string;
  summary: string;
  tags: [string, string, string];
  deliverables: [string, string, string];
  icon: IconName;
  image: string;
  imageAlt: string;
  detail: ServiceDetail;
};

export const services: Service[] = [
  {
    id: "architecture-design",
    number: "01",
    title: "Architecture Design Services",
    summary:
      "Concept, plans and elevations carried through design development, with a spatial idea your team can actually build.",
    tags: ["Concept design", "Plans & elevations", "Design development"],
    deliverables: ["Massing options", "Floor plans and elevations", "Design development set"],
    icon: "architecture",
    image: "/images/service-architecture.webp",
    imageAlt: "Architectural design presentation of a contemporary residence",
    detail: {
      eyebrow: "Architectural Design Services",
      headline: "Designing Spaces. Shaping",
      headlineAccent: "Experiences.",
      description:
        "From early concepts to developed architectural solutions, we create thoughtful spaces shaped around people, purpose and place.",
      heroImage: "/images/residential-building-01.webp",
      offeringsTitle: "Our Architectural Services",
      offerings: [
        { title: "Concept & Schematic Design", icon: "architecture" },
        { title: "Architectural Design Development", icon: "drafting" },
        { title: "Space Planning & Layouts", icon: "interior" },
        { title: "Site Analysis & Massing Studies", icon: "global" },
        { title: "Technical Design Coordination", icon: "permits" },
      ],
      processTitle: "A Simple & Collaborative Design Process",
      processSteps: [
        { step: "01", title: "Brief & Site Analysis" },
        { step: "02", title: "Concept Design" },
        { step: "03", title: "Design Development" },
        { step: "04", title: "Presentation & Handover" },
      ],
      reasons: [
        { title: "Design-Led Thinking", icon: "architecture" },
        { title: "Functional Planning", icon: "interior" },
        { title: "Visual Clarity", icon: "visualization" },
        { title: "Collaborative Delivery", icon: "consulting" },
      ],
    },
  },
  {
    id: "revit-drafting",
    number: "02",
    title: "Revit Drafting Outsourcing Services",
    summary:
      "2D documentation, redraws and renovation drawings produced to your templates, sheet standards and deadlines.",
    tags: ["2D documentation", "Redraws", "Renovation drawings"],
    deliverables: ["Modelled plans", "Redlines turned around", "Renovation drawing sets"],
    icon: "drafting",
    image: "/images/service-revit.webp",
    imageAlt: "Revit drafting view of a coordinated architectural model",
    detail: {
      eyebrow: "Architectural Documentation Support",
      headline: "Revit & CAD Drafting Outsourcing",
      headlineAccent: "Services",
      description:
        "Reliable drafting and documentation support for architects, contractors and property professionals.",
      heroImage: "/images/service-revit.webp",
      offeringsTitle: "Our Drafting Services",
      offerings: [
        { title: "Revit Drafting & BIM Documentation", icon: "drafting" },
        { title: "AutoCAD 2D Drafting", icon: "permits" },
        { title: "UK Renovation & Building Regulations", icon: "architecture" },
        { title: "Architectural Detailing", icon: "consulting" },
        { title: "Interior & Fit-Out Documentation", icon: "interior" },
      ],
      processTitle: "A Simple & Reliable Workflow",
      processSteps: [
        { step: "01", title: "Brief & Review", body: "Share drawings and requirements." },
        { step: "02", title: "Scope & Planning", body: "Confirm deliverables and timeline." },
        { step: "03", title: "Drafting & Coordination", body: "Develop drawings and models with updates." },
        { step: "04", title: "QA & Delivery", body: "Check, refine and deliver final files." },
      ],
      reasons: [
        { title: "Architectural Understanding", icon: "architecture" },
        { title: "Detail-Focused Documentation", icon: "permits" },
        { title: "Flexible Collaboration", icon: "consulting" },
        { title: "Reliable Turnaround", icon: "drafting" },
      ],
    },
  },
  {
    id: "permit-sets",
    number: "03",
    title: "Construction & Permit Sets Services",
    summary:
      "Permit and construction drawing sets coordinated for submission, consultant review and the site team.",
    tags: ["Permit sets", "Construction drawings", "Coordination"],
    deliverables: ["Submission sheets", "Consultant coordination", "Issued-for-construction updates"],
    icon: "permits",
    image: "/images/service-permits.webp",
    imageAlt: "Construction and permit drawing set for a residence",
    detail: {
      eyebrow: "Construction & Permit Sets Services",
      headline: "Construction & Permit Sets",
      headlineAccent: "Services",
      description:
        "Architectural drawing packages developed to communicate design intent, support permit applications, and guide construction.",
      heroImage: "/images/service-permits.webp",
      offeringsTitle: "Our Documentation Services",
      offerings: [
        { title: "Construction Drawing Sets", icon: "permits" },
        { title: "Permit Drawing Sets", icon: "drafting" },
        { title: "Technical Details", icon: "architecture" },
        { title: "Schedules & Specifications", icon: "consulting" },
        { title: "Revit & CAD Documentation", icon: "visualization" },
      ],
      processTitle: "A Simple & Reliable Workflow",
      processSteps: [
        { step: "01", title: "Brief & Review", body: "Review requirements and project information." },
        { step: "02", title: "Scope & Planning", body: "Confirm drawing scope, standards and timeline." },
        { step: "03", title: "Drafting & Documentation", body: "Develop detailed drawings in Revit or AutoCAD." },
        { step: "04", title: "QA & Delivery", body: "Review, coordinate and deliver final drawing sets." },
      ],
      reasons: [
        { title: "Architectural Understanding", icon: "architecture" },
        { title: "Detail-Focused Documentation", icon: "permits" },
        { title: "Flexible Collaboration", icon: "consulting" },
        { title: "Reliable Turnaround", icon: "drafting" },
      ],
    },
  },
  {
    id: "modeling-rendering",
    number: "04",
    title: "3D Modeling, Rendering and Animation Services",
    summary:
      "Accurate models, daylight-true renders and walkthroughs that explain proportion, material and atmosphere before anything is built.",
    tags: ["3D modeling", "Photoreal renders", "Walkthroughs"],
    deliverables: ["Coordinated model", "Still renders", "Edited walkthrough"],
    icon: "visualization",
    image: "/images/service-rendering-2.webp",
    imageAlt: "Photoreal architectural rendering and visualization",
    detail: {
      eyebrow: "3D Modeling, Rendering & Animation",
      headline: "3D Modeling, Rendering &",
      headlineAccent: "Animation Services",
      description:
        "From concept to compelling visuals. We transform architectural ideas into realistic 3D experiences that communicate design and bring projects to life.",
      heroImage: "/images/hero-slide-01.webp",
      offeringsTitle: "Our Visualization Services",
      offerings: [
        { title: "3D Modeling", icon: "visualization" },
        { title: "Exterior Rendering", icon: "architecture" },
        { title: "Interior Rendering", icon: "interior" },
        { title: "3D Animation", icon: "consulting" },
        { title: "360° Panoramas", icon: "global" },
      ],
      processTitle: "A Simple & Reliable Process",
      processSteps: [
        { step: "01", title: "Brief & Planning", body: "Understand your vision, drawings and project requirements." },
        { step: "02", title: "3D Modeling", body: "Build accurate 3D models with detailed geometry and layouts." },
        { step: "03", title: "Visualization", body: "Create realistic visuals through materials, lighting and rendering." },
        { step: "04", title: "Review & Delivery", body: "Refine the visuals and deliver final project files." },
      ],
      reasons: [
        { title: "Architectural Expertise", icon: "architecture" },
        { title: "Photorealistic Quality", icon: "visualization" },
        { title: "Reliable Turnaround", icon: "drafting" },
        { title: "Flexible Collaboration", icon: "consulting" },
      ],
    },
  },
  {
    id: "interior-design",
    number: "05",
    title: "Interior Design Services",
    summary:
      "Space planning, concept, materials and detailing that make the architecture livable and specific.",
    tags: ["Space planning", "Materials", "Detailing"],
    deliverables: ["Planning options", "Material palette", "Interior detail drawings"],
    icon: "interior",
    image: "/images/service-interior-2.webp",
    imageAlt: "Interior design of a furnished living space",
    detail: {
      eyebrow: "Interior Design Services",
      headline: "Interiors Designed Around the Way You",
      headlineAccent: "Live & Work.",
      description:
        "Thoughtful spaces, refined materials and detailed design — from first concept to final visualization.",
      heroImage: "/images/service-interior-2.webp",
      offeringsTitle: "Interior Design Services",
      offeringsSubtitle:
        "Comprehensive interior design solutions, from planning and concept to detailed design and visualization.",
      offerings: [
        { title: "Space Planning", body: "Functional layouts and circulation.", icon: "interior" },
        { title: "Concept & Moodboards", body: "A clear visual direction.", icon: "architecture" },
        { title: "Furniture, Fixtures & Finishes", body: "Materials and FF&E selection.", icon: "consulting" },
        { title: "Millwork & Detail Design", body: "Custom joinery and interior details.", icon: "permits" },
        { title: "Interior Documentation", body: "Plans, elevations and RCPs.", icon: "drafting" },
        { title: "3D Interior Visualization", body: "Photorealistic renders and 360° views.", icon: "visualization" },
      ],
      processTitle: "From First Idea to Completed Design",
      processSteps: [
        { step: "01", title: "Brief & Discovery", body: "Understand needs, style and budget." },
        { step: "02", title: "Space & Concept", body: "Develop layouts and moodboards." },
        { step: "03", title: "Design & Detail", body: "Finalize materials, FF&E and drawings." },
        { step: "04", title: "Visualize & Deliver", body: "Present, refine and issue the final package." },
      ],
      reasons: [
        { title: "Design-Led Thinking", icon: "architecture" },
        { title: "Functional Planning", icon: "interior" },
        { title: "Detail-Focused Delivery", icon: "permits" },
        { title: "Flexible Collaboration", icon: "consulting" },
      ],
    },
  },
];

export const serviceBar: Array<{
  label: string;
  href: string;
  icon: IconName;
}> = [
  { label: "Architecture Design", href: "/services/#architecture-design", icon: "architecture" },
  { label: "Interior Design", href: "/services/#interior-design", icon: "interior" },
  {
    label: "Building Permits & Drafting Services",
    href: "/services/#permit-sets",
    icon: "drafting",
  },
  {
    label: "Visualization / Animation",
    href: "/services/#modeling-rendering",
    icon: "visualization",
  },
];
