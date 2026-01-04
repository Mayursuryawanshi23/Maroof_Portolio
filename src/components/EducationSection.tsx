import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Calendar } from "lucide-react";

const educationData = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "DY Patil University",
    location: "Akurdi, Pune",
    period: "August 2025 - June 2027",
    status: "Pursuing",
    description: "Advanced studies in computer applications and software development",
  },
  {
    degree: "Bachelor of Science (B.Sc CS)",
    institution: "K.K Wagh ACS and CS College",
    location: "Nashik",
    period: "June 2022 - June 2025",
    status: "Completed",
    description:
      "Studied data science, analytics, web development, OS, databases, and programming",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "D.D Bytco Junior College",
    location: "Nashik",
    period: "July 2019 - May 2021",
    status: "Completed",
    description: "Science stream with focus on mathematics and physics",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "C.D.O Meri High School",
    location: "Nashik",
    period: "2014 - 2019",
    status: "Completed",
    description: "Foundation education with strong academic performance",
  },
];

const EducationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-20 md:py-32" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">Education</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My academic journey in computer science and technology
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-secondary" />

          {educationData.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`relative flex items-start gap-8 mb-12 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline dot */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.3, delay: index * 0.15 + 0.2 }}
                className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background -translate-x-1/2 z-10"
              />

              {/* Content card */}
              <div
                className={`ml-12 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="glass-card p-6 rounded-2xl gradient-border"
                >
                  <div
                    className={`flex items-center gap-2 mb-3 ${
                      index % 2 === 0 ? "md:justify-end" : ""
                    }`}
                  >
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        edu.status === "Pursuing"
                          ? "bg-primary/20 text-primary"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {edu.status}
                    </span>
                  </div>

                  <h3 className="font-display font-semibold text-lg text-foreground mb-1">
                    {edu.degree}
                  </h3>

                  <div
                    className={`flex items-center gap-2 text-primary mb-2 ${
                      index % 2 === 0 ? "md:justify-end" : ""
                    }`}
                  >
                    <GraduationCap className="w-4 h-4" />
                    <span className="text-sm font-medium">{edu.institution}</span>
                  </div>

                  <div
                    className={`flex items-center gap-2 text-muted-foreground text-sm mb-3 ${
                      index % 2 === 0 ? "md:justify-end" : ""
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{edu.period}</span>
                  </div>

                  <p className="text-sm text-muted-foreground">{edu.description}</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;