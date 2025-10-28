import { ProjectCard } from "./ProjectCard";

const projects = [
  {
    title: "V-Connect ERP",
    role: "UI Designer",
    tools: ["Figma", "Adobe XD"],
    overview: "Designed the ERP interface for college management, focusing on ease of use for students and staff.",
    highlights: [
      "Created dashboards for student profiles, attendance, and reports.",
      "Improved visual hierarchy and navigation."
    ],
    outcome: "Reduced task completion time for users by improving screen layout flow.",
    image: "https://images.unsplash.com/photo-1732115234692-3ee71d5363af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwY2FtcHVzJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjE2NjM3NDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    title: "Mother 001",
    role: "UI/UX Designer",
    tools: ["Figma"],
    overview: "Developed a healthcare app interface for expecting mothers to monitor and track their health.",
    highlights: [
      "Conducted user persona research to understand user needs.",
      "Designed interactive prototypes with calm, soft color tones for accessibility."
    ],
    outcome: "User-friendly design with clear navigation and empathetic content layout.",
    image: "https://images.unsplash.com/photo-1591608517093-3bb6aa9efe35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwbW9iaWxlJTIwYXBwfGVufDF8fHx8MTc2MTU5MTA2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    title: "Krisi App",
    role: "UI Designer",
    tools: ["Figma", "Miro"],
    overview: "Designed an agricultural app for farmers to access crop information, weather, and expert advice.",
    highlights: [
      "Focused on minimal, icon-based navigation for easy use.",
      "Created a high-contrast design suitable for outdoor screen visibility."
    ],
    outcome: "Enhanced accessibility and usability for rural users.",
    image: "https://images.unsplash.com/photo-1708548123094-8912a7da47eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyZSUyMGZhcm1pbmclMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2MTY2Mzc0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  }
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-gray-900 mb-4">Featured Projects</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A collection of projects showcasing my UI/UX design expertise across various domains including education, healthcare, and agriculture.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
