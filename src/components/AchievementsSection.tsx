import { Card } from "./ui/card";
import { Trophy, Lightbulb } from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "Smart India Hackathon (SIH)",
    description: "Participated in Smart India Hackathon",
    color: "bg-yellow-100 text-yellow-600"
  },
  {
    icon: Lightbulb,
    title: "Google Cloud Hackathon",
    description: "Participated in Google Cloud Hackathon at Vignan Institute of Engineering and Technology for Women",
    color: "bg-green-100 text-green-600"
  }
];

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-gray-900 mb-4">Achievements</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Recognition and participation in prestigious events
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className={`${achievement.color} p-3 rounded-lg`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-gray-900 mb-2">{achievement.title}</h3>
                    <p className="text-gray-600">{achievement.description}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
