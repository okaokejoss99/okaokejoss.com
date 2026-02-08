import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Megaphone, ShoppingCart, BarChart2, Briefcase, Palette, Users } from 'lucide-react'; // Updated icons

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skillsCategories = [
    {
      category: "Digital Marketing Strategy",
      icon: Megaphone,
      skills: [
        "SEO Strategy",
        "SEM & Google Ads",
        "Social Media Marketing",
        "Email Marketing",
        "Content Marketing",
        "Performance Marketing",
        "Growth Marketing",
        "Marketing Funnel Strategy"
      ]
    },
    {
      category: "E-commerce & Business Solutions",
      icon: ShoppingCart,
      skills: [
        "E-Commerce Optimization",
        "Marketplace Strategy",
        "Conversion Rate Optimization (CRO)",
        "Customer Acquisition Strategy",
        "Funnel Optimization",
        "Retargeting & Remarketing",
        "Business Strategy"
      ]
    },
    {
      category: "Data Analytics & Insights",
      icon: BarChart2,
      skills: [
        "Google Analytics",
        "Google Tag Manager",
        "Data Analysis",
        "KPI & Metrics Tracking",
        "Dashboard Reporting",
        "A/B Testing",
        "Customer Behavior Analysis",
        "Marketing Attribution"
      ]
    },
    {
      category: "Tools & Platforms",
      icon: Briefcase,
      skills: [
        "WordPress / CMS Management",
        "Google Data Studio",
        "Facebook Ads Manager",
        "TikTok Ads / Meta Ads",
        "Marketing Automation",
        "Project Management Tools",
        "Notion",
        "Slack / Teams"
      ]
    },
    {
      category: "Design & User Experience",
      icon: Palette,
      skills: [
        "UI/UX Design Principles",
        "Landing Page Optimization",
        "Creative Digital Content",
        "Adobe Illustrator",
        "User Journey Mapping",
        "Responsive Design",
        "Wireframing"
      ]
    },
    {
      category: "Business & Soft Skills",
      icon: Users,
      skills: [
        "Strategic Planning",
        "Project Management",
        "Stakeholder Management",
        "Client Communication",
        "Leadership",
        "Critical Thinking",
        "Problem Solving",
        "Team Collaboration"
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="skills" className="py-20 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-text mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">My</span> Skill's
          </motion.h2>
          <motion.p
            className="text-textSecondary max-w-2xl mx-auto text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Berbagai teknologi, alat, dan strategi yang saya gunakan untuk membangun solusi digital yang inovatif dan mendorong pertumbuhan bisnis.
          </motion.p>
        </motion.div>

        <motion.div 
          ref={ref}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {skillsCategories.map((category, index) => (
            <motion.div 
              key={index} 
              className="bg-surface p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center group relative overflow-hidden border border-border"
              variants={cardVariants}
              whileHover={{ y: -10 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
              />
              
              <motion.div 
                className="relative z-10"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 + 0.5, type: "spring", stiffness: 200 }}
              >
                <motion.div 
                  className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <category.icon size={36} className="text-white" />
                </motion.div>
                
                <motion.h3 
                  className="text-xl font-semibold text-text mb-4 group-hover:text-primary transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  {category.category}
                </motion.h3>
                
                <motion.div 
                  className="flex flex-wrap justify-center gap-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.7 }}
                >
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skillIndex}
                      className="px-3 py-1 bg-primary/20 text-primary text-sm rounded-full font-medium"
                      whileHover={{ scale: 1.1 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
