import { motion } from "framer-motion";
import { Globe2, Users, Lightbulb, TrendingUp } from "lucide-react";

const statisticsData = [
  {
    icon: Users,
    value: "940M",
    label: "People without electricity access",
    description:
      "Approximately 1 in 8 people globally lack access to electricity",
  },
  {
    icon: Globe2,
    value: "2.6B",
    label: "People without clean cooking access",
    description:
      "One-third of the world's population lacks access to clean cooking fuels",
  },
  {
    icon: Lightbulb,
    value: "$100B+",
    label: "Annual investment needed globally",
    description:
      "Required investment to achieve universal energy access by 2030",
  },
  {
    icon: TrendingUp,
    value: "4th",
    label: "Canada's global energy rank",
    description: "One of the world's largest energy producers and exporters",
  },
];

const Statistics = () => {
  return (
    <section id="statistics" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Global Energy Access Statistics
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Understanding the scale of energy poverty and Canada's potential
            impact
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {statisticsData.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex flex-col items-center text-center">
                <div className="p-3 bg-blue-100 rounded-full mb-4">
                  <stat.icon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-900 font-semibold mb-2">
                  {stat.label}
                </div>
                <p className="text-gray-600 text-sm">{stat.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 bg-blue-50 p-8 rounded-xl"
        >
          <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
            Canada's Potential Impact
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-900">Resources</h4>
              <ul className="space-y-2 text-gray-700">
                <li>• World's 4th largest energy producer</li>
                <li>• Abundant natural gas reserves</li>
                <li>• Significant renewable energy potential</li>
                <li>• Advanced energy infrastructure</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-900">Capabilities</h4>
              <ul className="space-y-2 text-gray-700">
                <li>• Leading clean technology innovations</li>
                <li>• Extensive infrastructure expertise</li>
                <li>• Strong environmental standards</li>
                <li>• International development experience</li>
              </ul>
            </div>
          </div>
        </motion.div> */}
      </div>
    </section>
  );
};

export default Statistics;
