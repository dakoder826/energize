import { motion } from "framer-motion";
import { Globe2, Zap, Users, TreePine } from "lucide-react";

const impactData = [
  {
    icon: Globe2,
    title: "Global Reach",
    description:
      "Canada's energy resources can help power developing nations and support their economic growth.",
    stat: "4th",
    statDescription: "Largest energy producer globally",
  },
  {
    icon: Zap,
    title: "Clean Energy",
    description:
      "Leading in clean energy technology and sustainable resource development.",
    stat: "82%",
    statDescription: "Non-emitting electricity generation",
  },
  {
    icon: Users,
    title: "Social Impact",
    description:
      "Providing affordable energy access can improve education, healthcare, and quality of life.",
    stat: "3B+",
    statDescription: "People impacted by energy poverty",
  },
  {
    icon: TreePine,
    title: "Environmental Focus",
    description:
      "Commitment to responsible resource management and environmental protection.",
    stat: "169B",
    statDescription: "Trees in Canadian forests",
  },
];

const Impact = () => {
  return (
    <section id="impact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-gray-900"
          >
            Making a Global Impact
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-xl text-gray-600"
          >
            Canada's energy sector is uniquely positioned to address global
            energy poverty while maintaining environmental responsibility.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {impactData.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex flex-col items-center text-center">
                <div className="p-3 bg-blue-100 rounded-full">
                  <item.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-gray-600">{item.description}</p>
                <div className="mt-4 pt-4 border-t border-gray-100 w-full">
                  <div className="text-3xl font-bold text-blue-600">
                    {item.stat}
                  </div>
                  <div className="text-sm text-gray-500">
                    {item.statDescription}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Impact;
