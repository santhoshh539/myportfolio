import { Card } from "./ui/card";
import { Mail, Phone, Linkedin, MapPin } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "santhoshhesarapu@gmail.com",
    href: "mailto:santhoshhesarapu@gmail.com",
    color: "bg-red-100 text-red-600"
  },
  {
    icon: Phone,
    label: "Phone",
    value: "9390193237",
    href: "tel:9390193237",
    color: "bg-green-100 text-green-600"
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/santhosh-esarapu-9b23a3386",
    href: "https://linkedin.com/in/santhosh-esarapu-9b23a3386",
    color: "bg-blue-100 text-blue-600"
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Visakhapatnam, India",
    href: null,
    color: "bg-purple-100 text-purple-600"
  }
];

export function ContactSection() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-gray-900 mb-4">Get In Touch</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Feel free to reach out for collaborations, opportunities, or just a friendly chat about design!
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-6">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            const content = (
              <Card className="p-6 hover:shadow-lg transition-shadow h-full">
                <div className="flex items-start gap-4">
                  <div className={`${info.color} p-3 rounded-lg flex-shrink-0`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-gray-900 mb-1">{info.label}</h4>
                    <p className="text-gray-600 break-words">{info.value}</p>
                  </div>
                </div>
              </Card>
            );

            if (info.href) {
              return (
                <a
                  key={index}
                  href={info.href}
                  target={info.href.startsWith("http") ? "_blank" : undefined}
                  rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="block"
                >
                  {content}
                </a>
              );
            }

            return <div key={index}>{content}</div>;
          })}
        </div>
      </div>
    </section>
  );
}
