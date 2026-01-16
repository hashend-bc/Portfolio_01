import { motion } from 'framer-motion';
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa';
import { experience } from '../../data/portfolio';

const ExperienceCard = ({ item, index }) => {
  const isWork = item.type === 'work';
  
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.2, duration: 0.8 }}
      viewport={{ once: true }}
      className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} mb-8`}
    >
      <div className={`flex-1 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <div className="flex items-center mb-3">
            <div className={`p-2 rounded-lg ${isWork ? 'bg-blue-100 dark:bg-blue-900' : 'bg-green-100 dark:bg-green-900'} mr-3`}>
              {isWork ? (
                <FaBriefcase className={`text-blue-600 dark:text-blue-400`} />
              ) : (
                <FaGraduationCap className={`text-green-600 dark:text-green-400`} />
              )}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {item.title}
              </h3>
              <p className="text-blue-600 dark:text-blue-400 font-medium">
                {item.company}
              </p>
            </div>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
            {item.period}
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            {item.description}
          </p>
        </motion.div>
      </div>
      
      <div className="flex-shrink-0 w-4 h-4 bg-blue-500 rounded-full border-4 border-white dark:border-gray-900 shadow-lg z-10"></div>
      
      <div className="flex-1"></div>
    </motion.div>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="section-padding bg-gradient-to-r from-gray-900 via-gray-800 to-black">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Experience & Education
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            My professional journey and educational background
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gray-200 dark:bg-gray-700"></div>
          
          {experience.map((item, index) => (
            <ExperienceCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;