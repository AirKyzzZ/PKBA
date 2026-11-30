'use client'

import { motion } from 'framer-motion'
import { Users, Clock, MapPin, Award, Calendar, Zap } from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: Users,
      title: 'Groupes de Niveaux',
      description: 'Débutant, intermédiaire et confirmé pour progresser à votre rythme.',
    },
    {
      icon: Clock,
      title: 'Horaires Flexibles',
      description: 'Séances en semaine et week-end pour s\'adapter à tous les emplois du temps.',
    },
    {
      icon: MapPin,
      title: 'Lieux Variés',
      description: 'Entraînements en salle et en extérieur pour découvrir différents environnements.',
    },
    {
      icon: Award,
      title: 'Coach Diplômé',
      description: 'Encadrement par un coach bénévole diplômé et expérimenté en parkour.',
    },
    {
      icon: Calendar,
      title: 'Événements Réguliers',
      description: 'Compétitions, sorties et rencontres avec d\'autres clubs.',
    },
    {
      icon: Zap,
      title: 'Progression Garantie',
      description: 'Méthodes d\'apprentissage éprouvées pour des résultats rapides.',
    }
  ]

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-cheddar font-bold text-gray-900 mb-4 sm:mb-6">
            Nos atouts
          </h2>
          <p className="text-lg sm:text-xl font-montserrat text-gray-600 max-w-3xl mx-auto px-4">
            Découvrez ce qui fait la force de PKBA et pourquoi nous sommes le choix idéal
            pour votre progression en parkour.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="bg-white rounded-xl p-5 sm:p-6 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 flex-shrink-0">
                    <feature.icon size={20} className="sm:w-6 sm:h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg sm:text-xl font-cheddar font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 font-montserrat leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 sm:mt-20 bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-6 sm:p-8 lg:p-12 text-white"
        >
          <div className="text-center mb-10">
            <h3 className="text-3xl md:text-4xl font-cheddar font-bold mb-3">
              PKBA en chiffres
            </h3>
            <p className="text-lg font-montserrat text-white/70">
              Une communauté qui grandit et progresse ensemble
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '3', label: 'Niveaux' },
              { number: '18+', label: 'Heures/semaine' },
              { number: '5', label: 'Jours/semaine' },
              { number: '105', label: 'Adhérents' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-cheddar font-bold mb-2 text-primary">
                  {stat.number}
                </div>
                <div className="text-white/60 font-montserrat font-medium text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Features
