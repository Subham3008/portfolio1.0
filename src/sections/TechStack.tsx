import { useState } from "react";
import { motion } from "framer-motion";
import { Shell, SectionHeader } from "@/components/Layout";
import { site } from "@/config/site";
import { Icon } from "@iconify/react";

const CATEGORY_ICONS: Record<string, string> = {
  All: "lucide:layers",
  Languages: "lucide:code-2",
  Frontend: "lucide:layout",
  Backend: "lucide:server",
  "Databases and caching": "lucide:database",
  "Background processing and media": "lucide:audio-lines",
  "Tools and deployment": "lucide:cloud",
  Integrations: "lucide:plug",
};

const SKILL_ICONS: Record<string, string> = {
  JavaScript: "logos:javascript",
  TypeScript: "logos:typescript-icon",
  HTML5: "logos:html-5", CSS3: "logos:css-3", SQL: "lucide:database",

  "React.js": "logos:react",
  "Next.js": "logos:nextjs-icon",
  "Tailwind CSS": "logos:tailwindcss-icon",
  Bootstrap: "logos:bootstrap", "React Router": "logos:react-router",
  "React Hook Form": "simple-icons:reacthookform", "Context API": "logos:react", "shadcn/ui": "simple-icons:shadcnui",
  "Redux Toolkit": "logos:redux",
  "TanStack Query": "simple-icons:reactquery",

  "Node.js": "logos:nodejs-icon",
  "Express.js": "logos:express",
  "REST APIs": "lucide:braces",
  "Socket.IO": "simple-icons:socketdotio",
  JWT: "logos:jwt-icon",
  "Google OAuth": "logos:google-icon",

  MongoDB: "logos:mongodb-icon",
  Mongoose: "simple-icons:mongoose",

  Docker: "logos:docker-icon",
  Redis: "logos:redis", MySQL: "logos:mysql-icon", bcrypt: "lucide:key-round", Zod: "simple-icons:zod",
  Vercel: "logos:vercel-icon",

  Git: "logos:git-icon",
  GitHub: "logos:github-icon",
  Postman: "logos:postman-icon",

  BullMQ: "lucide:list-ordered", FFmpeg: "simple-icons:ffmpeg", HLS: "lucide:radio",
  "GitHub Actions": "simple-icons:githubactions", "VS Code": "logos:visual-studio-code",
  Render: "simple-icons:render", Razorpay: "simple-icons:razorpay", Cloudinary: "logos:cloudinary-icon",
  ImageKit: "lucide:image", Nodemailer: "lucide:mail",
};

export function TechStack() {
  const [activeCategory, setActiveCategory] =
    useState<string>("All");

  const categories = ["All", ...Object.keys(site.skills)];
  const filteredSkills = activeCategory === "All" ? Object.values(site.skills).flat() : site.skills[activeCategory];
  if (categories.length === 1) return null;

  return (
    <div id="skills">
      <SectionHeader
        title="Tech Stack"
        aside={
          <span className="hidden font-mono text-[10px] tracking-wider text-[var(--soft)] sm:inline">
            ( select tab to filter )
          </span>
        }
      />

      <Shell className="px-6 py-6 sm:px-8">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--chip)] p-1">
          {categories.map((cat) => {
            const iconName =
              CATEGORY_ICONS[cat] || "lucide:layers";

            const isActive = activeCategory === cat;

            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(cat)}
                className="relative flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[12px] font-medium cursor-pointer"
              >
                {/* Sliding Active Pill */}
                {isActive && (
                  <motion.div
                    layoutId="active-category-pill"
                    className="absolute inset-0 rounded-md bg-[var(--fg)] shadow-sm"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                      mass: 0.8,
                    }}
                  />
                )}

                {/* Content */}
                <span
                  className={`relative z-10 flex items-center gap-1.5 transition-colors duration-200 ${
                    isActive
                      ? "font-semibold text-[var(--bg)]"
                      : "text-[var(--muted)]"
                  }`}
                >
                  <Icon
                    icon={iconName}
                    width={14}
                    height={14}
                    className="size-3.5"
                  />

                  {cat}
                </span>
              </button>
            );
          })}
        </div>

        {/* Skill Items Grid */}
        <div className="mt-6 flex flex-wrap gap-2.5">
          {filteredSkills.map((skill, index) => {
            const iconName =
              SKILL_ICONS[skill] || "lucide:code-2";

            return (
              <motion.span
                key={`${activeCategory}-${skill}`}
                initial={{
                  opacity: 0,
                  filter: "blur(8px)",
                }}
                animate={{
                  opacity: 1,
                  filter: "blur(0px)",
                }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.03,
                  ease: "easeOut",
                }}
                className="
                    flex
                    cursor-default
                    items-center
                    gap-2
                    rounded-md
                    border
                    border-[var(--line)]
                    bg-[var(--card)]
                    px-3
                    py-1.5
                    font-mono
                    text-[12px]
                    text-[var(--muted)]
                    transition-all
                    duration-200
                    hover:-translate-y-0.5
                    hover:border-[var(--fg)]
                    hover:bg-[var(--fg)]
                    hover:text-[var(--bg)]
                    shadow-xs
                    group
                  "
              >
                <Icon
                  icon={iconName}
                  width={16}
                  height={16}
                  className="
                      size-4
                      shrink-0
                      transition-colors
                      group-hover:filter
                      group-hover:brightness-110
                    "
                />

                {skill}
              </motion.span>
            );
          })}
        </div>
      </Shell>
    </div>
  );
}

export default TechStack;
