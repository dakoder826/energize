import { motion } from "framer-motion";
import { Battery, Factory, Lightbulb, Leaf } from "lucide-react";

const solutions = [
  {
    title: "Clean Natural Gas",
    icon: Factory,
    description:
      "Canada's abundant natural gas resources can provide reliable, cleaner energy to developing nations, replacing coal and reducing emissions while ensuring energy security.",
    benefits: [
      "Lower carbon emissions than coal",
      "Reliable base load power",
      "Abundant supply",
      "Existing infrastructure",
    ],
  },
  {
    title: "Renewable Technology",
    icon: Leaf,
    description:
      "Canadian expertise in renewable energy technology can help developing nations build sustainable power infrastructure while creating local jobs and economic opportunities.",
    benefits: [
      "Solar and wind expertise",
      "Technology transfer",
      "Local capacity building",
      "Sustainable development",
    ],
  },
  {
    title: "Oil Industry Leadership",
    icon: Lightbulb,
    description:
      "Canada's world-class oil industry combines cutting-edge technology with strict environmental standards to provide reliable energy solutions while supporting economic development globally.",
    benefits: [
      "Advanced extraction methods",
      "Environmental stewardship",
      "Economic partnerships",
      "Industry best practices",
    ],
  },
  {
    title: "Smart Grid Solutions",
    icon: Battery,
    description:
      "Advanced grid technologies and energy storage solutions can help communities establish reliable power distribution systems that support economic growth.",
    benefits: [
      "Reliable power distribution",
      "Energy storage solutions",
      "Grid stability",
      "Remote area access",
    ],
  },
];

const Solutions = () => {
  return (
    <section id="solutions" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Canadian Solutions for Global Energy Access
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Leveraging our resources and expertise to create sustainable energy
            solutions worldwide
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div className="p-8">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-blue-100 rounded-full">
                    <solution.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="ml-4 text-2xl font-semibold text-gray-900">
                    {solution.title}
                  </h3>
                </div>
                <p className="text-gray-600 mb-6">{solution.description}</p>
                <div className="space-y-3">
                  {solution.benefits.map((benefit, benefitIndex) => (
                    <div
                      key={benefitIndex}
                      className="flex items-center text-gray-700"
                    >
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3" />
                      {benefit}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
