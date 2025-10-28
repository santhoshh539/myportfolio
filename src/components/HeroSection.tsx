import { Button } from "./ui/button";
import { Briefcase, Download, Mail } from "lucide-react";
import profilePhoto from "figma:asset/ca97719306a4d976af8caf9d8f7da47b936eb0cb.png";
import resumePDF from "figma:asset/f34d90e558105b7bc140b0a5ab2339148289db1c.png";

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = resumePDF;
    link.download = 'Santhosh_Esarapu_Resume.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-blue-50 text-blue-600 rounded-full mb-4">
                UI/UX Designer
              </span>
              <h1 className="text-gray-900 mb-4">
                👋 Hi, I'm Santhosh Esarapu
              </h1>
              <p className="text-gray-600 mb-6">
                A passionate UI/UX Designer from Visakhapatnam, India.
                I'm currently pursuing my B.Tech at Visakha Institute of Engineering and Technology.
              </p>
              <p className="text-gray-600 mb-6">
                With 1 year of professional experience at ONETAP ORBIT, I specialize in creating intuitive and visually engaging user experiences.
                I love solving design challenges that make technology easy and enjoyable for everyone.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button onClick={() => scrollToSection("projects")} size="lg">
                <Briefcase className="mr-2 h-5 w-5" />
                View My Work
              </Button>
              <Button variant="outline" size="lg" onClick={downloadResume}>
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </Button>
              <Button variant="outline" size="lg" onClick={() => scrollToSection("contact")}>
                <Mail className="mr-2 h-5 w-5" />
                Contact Me
              </Button>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl transform rotate-3"></div>
              <div className="relative rounded-2xl overflow-hidden border-4 border-white shadow-2xl">
                <img
                  src={profilePhoto}
                  alt="Santhosh Esarapu - UI/UX Designer"
                  className="w-full h-full object-cover aspect-square"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
