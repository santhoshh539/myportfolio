import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProjectCardProps {
  title: string;
  role: string;
  tools: string[];
  overview: string;
  highlights: string[];
  outcome: string;
  image: string;
}

export function ProjectCard({ title, role, tools, overview, highlights, outcome, image }: ProjectCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-video overflow-hidden bg-gray-100">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-gray-900 mb-2">{title}</h3>
          <p className="text-gray-600 mb-3">{role}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {tools.map((tool) => (
              <Badge key={tool} variant="secondary">{tool}</Badge>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="text-gray-900 mb-2">Overview</h4>
            <p className="text-gray-600">{overview}</p>
          </div>

          <div>
            <h4 className="text-gray-900 mb-2">Highlights</h4>
            <ul className="space-y-2">
              {highlights.map((highlight, index) => (
                <li key={index} className="text-gray-600 flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 mb-2">Outcome</h4>
            <p className="text-gray-600">{outcome}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
