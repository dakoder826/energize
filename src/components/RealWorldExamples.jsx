import { motion } from "framer-motion";
import { MapPin, Users, Home, Building } from "lucide-react";

// Import local images
import kenyaImage from "../assets/kenya.jpg";
import bangladeshImage from "../assets/bangladesh.jpg";
import peruImage from "../assets/peru.jpg";
import pacificImage from "../assets/pacific.jpg";

const examples = [
  {
    location: "Sub-Saharan Africa",
    icon: MapPin,
    stats: {
      population: "600M",
      access: "48%",
      cooking: "17%",
    },
    story: {
      title: "Rural Communities in Kenya",
      description:
        "In rural Kenya, many families rely on kerosene lamps for lighting and wood for cooking. Children study by candlelight after dark, limiting their education opportunities. Women spend hours collecting firewood, time that could be spent on income-generating activities.",
      impact:
        "Access to reliable electricity could increase household income by 30% and improve children's educational outcomes significantly.",
    },
    image: kenyaImage,
  },
  {
    location: "South Asia",
    icon: Users,
    stats: {
      population: "200M",
      access: "94%",
      cooking: "57%",
    },
    story: {
      title: "Urban Slums in Bangladesh",
      description:
        "In Dhaka's slums, families have limited access to clean electricity. Unsafe electrical connections lead to frequent fires and health hazards. Small businesses struggle to operate refrigeration or machinery, limiting economic growth.",
      impact:
        "Reliable energy access could enable small enterprises to grow, creating jobs and improving living standards for entire communities.",
    },
    image: bangladeshImage,
  },
  {
    location: "Latin America",
    icon: Home,
    stats: {
      population: "17M",
      access: "97%",
      cooking: "85%",
    },
    story: {
      title: "Remote Villages in Peru",
      description:
        "High in the Andes, communities lack grid connection. Solar panels have been introduced, but maintenance and battery replacement remain challenges. Healthcare clinics cannot operate medical equipment or store vaccines properly.",
      impact:
        "Sustainable energy solutions could improve healthcare delivery and enable telemedicine connections to urban medical centers.",
    },
    image: peruImage,
  },
  {
    location: "Small Island States",
    icon: Building,
    stats: {
      population: "10M",
      access: "70%",
      cooking: "80%",
    },
    story: {
      title: "Pacific Island Communities",
      description:
        "Remote Pacific islands depend on expensive diesel generators for electricity. Rising sea levels threaten infrastructure, while high fuel costs make energy unaffordable for many families. Traditional fishing and agriculture are impacted by lack of refrigeration.",
      impact:
        "Renewable energy microgrids could provide energy independence and resilience against climate change impacts.",
    },
    image: pacificImage,
  },
];

const canadianSolutions = [
  {
    title: "Clean Technology Transfer",
    description:
      "Sharing Canadian innovations in renewable energy and grid management",
    examples: [
      "Solar panel manufacturing expertise",
      "Smart grid technologies",
      "Energy storage solutions",
    ],
  },
  {
    title: "Resource Development",
    description: "Providing cleaner alternatives to traditional energy sources",
    examples: [
      "LNG exports for cleaner cooking",
      "Hydroelectric project expertise",
      "Geothermal development knowledge",
    ],
  },
  {
    title: "Capacity Building",
    description: "Training local communities and technicians",
    examples: [
      "Technical education programs",
      "Maintenance training",
      "Local workforce development",
    ],
  },
];

const RealWorldExamples = () => {
  return (
    <section id="examples" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Real-World Impact of Energy Poverty
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
            Understanding the human stories behind the statistics reveals the
            urgent need for sustainable energy solutions and how Canada can make
            a meaningful difference.
          </p>
        </motion.div>

        <div className="space-y-16">
          {examples.map((example, index) => (
            <motion.div
              key={example.location}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="p-8 lg:p-12">
                  <div className="flex items-center mb-6">
                    <div className="p-3 bg-blue-100 rounded-full">
                      <example.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="ml-4 text-2xl font-bold text-gray-900">
                      {example.location}
                    </h3>
                  </div>

                  {/* <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">
                        {example.stats.population}
                      </div>
                      <div className="text-sm text-gray-600">
                        People affected
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">
                        {example.stats.access}
                      </div>
                      <div className="text-sm text-gray-600">
                        Electricity access
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-orange-600">
                        {example.stats.cooking}
                      </div>
                      <div className="text-sm text-gray-600">Clean cooking</div>
                    </div>
                  </div> */}

                  <div className="space-y-4">
                    <h4 className="text-xl font-semibold text-gray-900">
                      {example.story.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {example.story.description}
                    </p>
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h5 className="font-semibold text-gray-900 mb-2">
                        Potential Impact:
                      </h5>
                      <p className="text-gray-700">{example.story.impact}</p>
                    </div>
                  </div>
                </div>

                <div className="relative h-64 lg:h-auto">
                  <img
                    src={example.image}
                    alt={example.story.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 bg-blue-600 rounded-xl p-8 md:p-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
            How Canada Can Help
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {canadianSolutions.map((solution) => (
              <div key={solution.title} className="text-center">
                <h4 className="text-xl font-semibold text-white mb-4">
                  {solution.title}
                </h4>
                <p className="text-blue-100 mb-4">{solution.description}</p>
                <ul className="space-y-2 text-blue-50">
                  {solution.examples.map((example, exampleIndex) => (
                    <li key={exampleIndex} className="text-sm">
                      • {example}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div> */}
      </div>
    </section>
  );
};

export default RealWorldExamples;
