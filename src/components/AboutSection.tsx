import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Palette, Database, Server, Heart } from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skills = [
    {
      icon: Code,
      title: "Frontend Development",
      description: "React, TypeScript, Tailwind CSS, Next.js",
      color: "from-primary/20 to-secondary/20",
    },
    {
      icon: Server,
      title: "Backend Development",
      description: "Node.js, Express, Python, REST APIs",
      color: "from-secondary/20 to-accent/20",
    },
    {
      icon: Database,
      title: "Database Management",
      description: "MongoDB, PostgreSQL, Firebase",
      color: "from-accent/20 to-primary/20",
    },
    {
      icon: Palette,
      title: "Creative Arts",
      description: "Portrait Art, Digital Design, UI/UX",
      color: "from-primary/20 to-accent/20",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-32" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">About Me</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Passionate developer and artist creating digital experiences that matter
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass-card p-6 md:p-8 rounded-2xl gradient-border">
              <p className="text-foreground leading-relaxed mb-4">
                My name is <span className="gradient-text font-semibold">Maroof Sayyed Mustafa</span>.
                I am originally from Nashik and currently living in Pune for further education.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I completed my Bachelor's degree in Computer Science from K.K. Wagh College,
                Nashik in 2022. Currently, I'm pursuing my Master's in Computer Applications (MCA)
                at MIT-WPU, Pune, where I'm deepening my knowledge in advanced software development
                and emerging technologies.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Beyond academics, I'm passionate about cricket and have captained my college team.
                I'm also a portrait artist with over 150 commissioned works, showcasing my creative
                side through digital and traditional mediums.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My goal is to create innovative solutions that make a positive impact on people's lives,
                combining technical expertise with creative thinking.
              </p>
            </div>

            {/* Skills Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 gap-4"
            >
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  className={`glass-card p-4 rounded-xl gradient-border bg-gradient-to-br ${skill.color} hover:scale-105 transition-transform duration-300`}
                >
                  <skill.icon className="w-8 h-8 text-primary mb-2" />
                  <h3 className="font-semibold text-sm mb-1">{skill.title}</h3>
                  <p className="text-xs text-muted-foreground">{skill.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Passion Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="glass-card p-6 md:p-8 rounded-2xl gradient-border">
              <h3 className="font-display font-semibold text-xl mb-6 gradient-text">
                What Drives Me
              </h3>
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.6 }}
                  className="flex items-start gap-3"
                >
                  <Code className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Clean Code</h4>
                    <p className="text-sm text-muted-foreground">
                      Writing maintainable, scalable, and efficient code is my passion.
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.7 }}
                  className="flex items-start gap-3"
                >
                  <Palette className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Creative Solutions</h4>
                    <p className="text-sm text-muted-foreground">
                      Combining technology with creativity to solve real-world problems.
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.8 }}
                  className="flex items-start gap-3"
                >
                  <Heart className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">User Experience</h4>
                    <p className="text-sm text-muted-foreground">
                      Creating intuitive and delightful experiences for users.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
