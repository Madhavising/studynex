import React from "react";
import { Code2, Trophy, Target, Briefcase, Zap, Users } from "lucide-react";

const features = [
  {
    icon: Code2,
    title: "Code-First Learning",
    desc: "Practice real-world coding with hands-on examples and practical notes.",
    gradient: "from-blue-400 to-blue-600",
  },
  {
    icon: Target,
    title: "Structured Learning Paths",
    desc: "Follow clear paths for Frontend, Backend, Full Stack, and DSA.",
    gradient: "from-green-400 to-green-600",
  },
  {
    icon: Zap,
    title: "Instant Feedback",
    desc: "Understand your code better with quick feedback and best practices.",
    gradient: "from-purple-400 to-purple-600",
  },
  {
    icon: Trophy,
    title: "Interview Preparation",
    desc: "Strengthen problem-solving skills and prepare for real interviews.",
    gradient: "from-yellow-400 to-yellow-500",
  },
  {
    icon: Briefcase,
    title: "Real Projects",
    desc: "Build industry-style projects with proper structure and guidance.",
    gradient: "from-pink-400 to-pink-600",
  },
  {
    icon: Users,
    title: "Developer Community",
    desc: "Learn, grow, and build with a community of modern developers.",
    gradient: "from-teal-400 to-teal-600",
  },
];

const Features = () => {
  return (
    <section className="relative overflow-hidden bg-gray-900 text-white py-14 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center mb-9 sm:mb-12 lg:mb-16">
          {/* <div className="flex items-center justify-center gap-2 mb-2">
      <span className="w-7 h-[2px] bg-green-500" />
      <span className="text-green-400 text-xs sm:text-sm font-semibold uppercase tracking-[2px]">
        Why StudyNex
      </span>
      <span className="w-7 h-[2px] bg-green-500" />
    </div> */}

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
            Why Choose StudyNex?
          </h2>

          <p className="mt-3 sm:mt-4 text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed px-2">
            A coding-first platform built for modern developers to learn, build,
            and excel.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-7">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="
                  group relative flex flex-col
                  min-w-0 h-full
                  p-3.5 sm:p-5 lg:p-7
                  rounded-xl sm:rounded-2xl
                  bg-gray-800/70
                  border border-white/[0.06]
                  shadow-lg
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:bg-gray-800
                  hover:border-green-500/30
                  hover:shadow-xl hover:shadow-green-500/5
                "
              >
                {/* Icon */}
                <div
                  className={`
                    flex items-center justify-center
                    w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14
                    mb-3 sm:mb-5
                    rounded-xl
                    bg-gradient-to-br ${feature.gradient}
                    shadow-md
                    transition-transform duration-300
                    group-hover:scale-105
                  `}
                >
                  <Icon
                    className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-white"
                    strokeWidth={2}
                  />
                </div>

                {/* Title */}
                <h3
                  className="
                  text-sm sm:text-base lg:text-xl
                  font-semibold
                  leading-snug
                  text-white
                  mb-2 sm:mb-3
                "
                >
                  {feature.title}
                </h3>

                {/* Description */}
                <p
                  className="
                  text-[12px] sm:text-sm lg:text-base
                  text-gray-400
                  leading-relaxed
                "
                >
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
