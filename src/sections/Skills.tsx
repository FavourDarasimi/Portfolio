import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import css3Icon from "../assets/skills/css.svg";
import djangoIcon from "../assets/skills/django.svg";
import djangoRestIcon from "../assets/skills/djangorestframework.png";
import dockerIcon from "../assets/skills/docker.svg";
import framerIcon from "../assets/skills/framer.svg";
import gitIcon from "../assets/skills/git.svg";
import githubIcon from "../assets/skills/github.svg";
import htmlIcon from "../assets/skills/html5.svg";
import javascriptIcon from "../assets/skills/javascript.svg";
import nextIcon from "../assets/skills/nextdotjs.svg";
import openApiIcon from "../assets/skills/openapiinitiative.svg";
import postmanIcon from "../assets/skills/postman.svg";
import pythonIcon from "../assets/skills/python.svg";
import reactIcon from "../assets/skills/react.svg";
import supabaseIcon from "../assets/skills/supabase.svg";
import tailwindIcon from "../assets/skills/tailwindcss.svg";
import typescriptIcon from "../assets/skills/typescript.svg";
import vercelIcon from "../assets/skills/vercel.svg";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";

interface SkillsProps {
  skillsRef: React.RefObject<HTMLDivElement | null>;
}

type StackSkill = {
  name: string;
  icon: string;
  invertInDark?: boolean;
};

type SkillCategory = {
  title: string;
  description: string;
  skills: StackSkill[];
};

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Engineering",
    description: "Building responsive, modern, and accessible user interfaces.",
    skills: [
      { name: "Next.js", icon: nextIcon, invertInDark: true },
      { name: "React", icon: reactIcon },
      { name: "TypeScript", icon: typescriptIcon },
      { name: "JavaScript", icon: javascriptIcon },
      { name: "Tailwind CSS", icon: tailwindIcon },
      { name: "Framer Motion", icon: framerIcon },
      { name: "HTML5", icon: htmlIcon },
      { name: "CSS3", icon: css3Icon },
    ],
  },
  {
    title: "Backend & Systems",
    description: "Designing REST APIs, database schemas, and business logic.",
    skills: [
      { name: "Django", icon: djangoIcon },
      { name: "Django REST Framework", icon: djangoRestIcon },
      { name: "Python", icon: pythonIcon },
      { name: "Supabase", icon: supabaseIcon },
      { name: "Postman", icon: postmanIcon },
      { name: "REST APIs", icon: openApiIcon },
    ],
  },
  {
    title: "Tools & Ecosystem",
    description: "Version control, containerization, and cloud deployment.",
    skills: [
      { name: "Docker", icon: dockerIcon },
      { name: "Git", icon: gitIcon },
      { name: "GitHub", icon: githubIcon, invertInDark: true },
      { name: "Vercel", icon: vercelIcon, invertInDark: true },
    ],
  },
];

const iconListVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07 },
  },
};

const iconFallVariants: Variants = {
  hidden: (skillIndex: number) => ({
    opacity: 0,
    y: -240,
    rotate: skillIndex % 2 === 0 ? -18 : 18,
  }),
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { type: "spring", stiffness: 210, damping: 15 },
  },
};

const Skills: React.FC<SkillsProps> = ({ skillsRef }) => {
  const reduceMotion = useReducedMotion();

  return (
    <section ref={skillsRef} className="py-16 sm:py-24 px-4 sm:px-6 md:px-8">
      <SectionHeader
        index="02"
        label="Skills"
        title="Skills & Stack Proficiency"
        deck="A battle-tested set of languages, frameworks, and developer tools I use to turn ideas into production-ready web products."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-10 sm:mt-14">
        {skillCategories.map((category, categoryIndex) => (
          <Reveal key={category.title} className="h-full">
            <article className="h-full border border-rule bg-card p-5 sm:p-6 flex flex-col hover:border-ink/40 motion-safe:transition-[transform,border-color,box-shadow] motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-sm">
              <div className="flex items-baseline gap-3 border-b border-rule pb-3">
                <span className="shrink-0 border border-rule px-2 py-1 font-mono text-[10px] text-ink-soft">
                  2.{categoryIndex + 1}
                </span>
                <h3 className="text-base font-semibold tracking-tight">
                  {category.title}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-ink-soft mt-4">
                {category.description}
              </p>

              <div className="skill-blueprint relative mt-6 h-[320px] overflow-hidden border border-rule bg-background">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-4 bottom-4 h-px bg-ink/25"
                />
                <motion.ul
                  aria-label={`${category.title} technologies`}
                  variants={iconListVariants}
                  initial={reduceMotion ? false : "hidden"}
                  whileInView={reduceMotion ? undefined : "visible"}
                  viewport={{ once: true, amount: 0.5 }}
                  className="absolute inset-x-3 top-3 bottom-6 grid grid-cols-3 content-end gap-x-2 gap-y-3"
                >
                  {category.skills.map((skill, skillIndex) => {
                    return (
                      <motion.li
                        key={skill.name}
                        custom={skillIndex}
                        variants={iconFallVariants}
                        className="flex min-h-[88px] flex-col items-center justify-end gap-2 text-center"
                      >
                        <div className="grid size-16 place-items-center rounded-xl border border-rule bg-card shadow-sm">
                          <img
                            src={skill.icon}
                            alt=""
                            aria-hidden="true"
                            width={32}
                            height={32}
                            className={`h-8 w-8 object-contain${skill.invertInDark ? " dark:invert" : ""}`}
                          />
                        </div>
                        <span className="text-[10px] leading-tight text-ink-soft">
                          {skill.name}
                        </span>
                      </motion.li>
                    );
                  })}
                </motion.ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Skills;
