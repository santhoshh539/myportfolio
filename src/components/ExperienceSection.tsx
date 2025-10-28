import { Card } from "./ui/card";
import { Briefcase, Calendar, ExternalLink } from "lucide-react";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-gray-900 mb-4">Experience</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            My professional journey in UI/UX design
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Card className="p-8">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Briefcase className="h-6 w-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-2">UI/UX Designer</h3>
                <a 
                  href="https://onetaporbit.vercel.app" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 mb-3 inline-flex items-center gap-2 group"
                >
                  ONETAP ORBIT
                  <ExternalLink className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
                <div className="flex items-center gap-2 text-gray-600 mb-4 mt-3">
                  <Calendar className="h-4 w-4" />
                  <span>Oct 2024 – Present</span>
                </div>
                <ul className="space-y-3">
                  <li className="text-gray-600 flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    <span>Designed and implemented digital interfaces for web and mobile products.</span>
                  </li>
                  <li className="text-gray-600 flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    <span>Worked closely with developers to deliver pixel-perfect UI.</span>
                  </li>
                  <li className="text-gray-600 flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    <span>Conducted usability testing and gathered user feedback for iterations.</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
