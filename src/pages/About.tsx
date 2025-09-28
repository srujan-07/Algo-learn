import React from 'react';
import { motion } from 'framer-motion';
import './About.css';
import { 
  Heart, 
  Users, 
  Globe, 
  Code, 
  Award, 
  Target,
  ArrowRight,
  BookOpen,
  Lightbulb,
  Shield,
  Zap
} from 'lucide-react';

const About: React.FC = () => {
  const team = [
    {
      name: 'Algorand Foundation',
      role: 'Blockchain Infrastructure',
      description: 'Building the future of finance with secure, scalable, and sustainable blockchain technology.',
      icon: Globe
    },
    {
      name: 'Developer Community',
      role: 'Open Source Contributors',
      description: 'Thousands of developers worldwide contributing to the Algorand ecosystem.',
      icon: Users
    },
    {
      name: 'Educational Partners',
      role: 'Learning Resources',
      description: 'Universities and institutions providing comprehensive blockchain education.',
      icon: BookOpen
    }
  ];

  const values = [
    {
      icon: Shield,
      title: 'Security First',
      description: 'We prioritize security in all aspects of blockchain development, from smart contracts to network architecture.'
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Algorand delivers high-performance blockchain solutions with instant finality and low fees.'
    },
    {
      icon: Globe,
      title: 'Sustainability',
      description: 'Our Pure Proof of Stake consensus is environmentally friendly and energy efficient.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We believe in the power of community-driven development and open source collaboration.'
    }
  ];

  const milestones = [
    {
      year: '2019',
      title: 'Algorand Mainnet Launch',
      description: 'Algorand launched its mainnet with Pure Proof of Stake consensus mechanism.'
    },
    {
      year: '2020',
      title: 'Smart Contract Platform',
      description: 'Introduced smart contract capabilities and developer tools for building on Algorand.'
    },
    {
      year: '2021',
      title: 'Ecosystem Growth',
      description: 'Rapid expansion of DeFi protocols, NFTs, and enterprise applications.'
    },
    {
      year: '2022',
      title: 'Developer Tools',
      description: 'Launch of AlgoKit and improved developer experience with better tooling.'
    },
    {
      year: '2023',
      title: 'Puya TypeScript',
      description: 'Introduction of Puya, allowing smart contract development in TypeScript.'
    },
    {
      year: '2024',
      title: 'Educational Platform',
      description: 'Launch of comprehensive learning platforms and developer education initiatives.'
    }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="section bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="section-title">About Algorand Learning Platform</h1>
            <p className="section-subtitle">
              We're on a mission to make Algorand blockchain development accessible to everyone. 
              Our platform provides comprehensive learning resources, interactive tutorials, 
              and real-world examples to help developers build the future of finance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section">
        <div className="container">
          <motion.div
            className="mission-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="mission-text">
              <h2>Our Mission</h2>
              <p>
                To democratize blockchain education and empower developers worldwide to build 
                innovative applications on Algorand. We believe that blockchain technology 
                should be accessible, understandable, and practical for everyone.
              </p>
              <div className="mission-stats">
                <div className="mission-stat">
                  <div className="stat-number">10,000+</div>
                  <div className="stat-label">Students Taught</div>
                </div>
                <div className="mission-stat">
                  <div className="stat-number">500+</div>
                  <div className="stat-label">Learning Modules</div>
                </div>
                <div className="mission-stat">
                  <div className="stat-number">50+</div>
                  <div className="stat-label">Smart Contracts</div>
                </div>
              </div>
            </div>
            <div className="mission-visual">
              <div className="mission-image">
                <div className="floating-card">
                  <Code size={24} />
                  <span>Smart Contracts</span>
                </div>
                <div className="floating-card">
                  <BookOpen size={24} />
                  <span>Learning</span>
                </div>
                <div className="floating-card">
                  <Users size={24} />
                  <span>Community</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Our Values</h2>
            <p className="section-subtitle">
              The principles that guide everything we do
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div 
                  key={value.title}
                  className="value-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="value-icon">
                    <Icon size={32} />
                  </div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Our Community</h2>
            <p className="section-subtitle">
              Built by the community, for the community
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {team.map((member, index) => {
              const Icon = member.icon;
              return (
                <motion.div 
                  key={member.name}
                  className="team-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="team-icon">
                    <Icon size={40} />
                  </div>
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-description">{member.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Algorand Timeline</h2>
            <p className="section-subtitle">
              Key milestones in Algorand's journey
            </p>
          </motion.div>

          <motion.div 
            className="timeline"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {milestones.map((milestone, index) => (
              <motion.div 
                key={milestone.year}
                className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="timeline-content">
                  <div className="timeline-year">{milestone.year}</div>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Ready to Start Learning?</h2>
            <p>
              Join thousands of developers who are already building the future on Algorand. 
              Start your journey today with our comprehensive learning platform.
            </p>
            <div className="cta-buttons">
              <a href="/learn" className="btn btn-primary">
                <BookOpen size={20} />
                Start Learning
              </a>
              <a href="/tutorials" className="btn btn-secondary">
                <Lightbulb size={20} />
                Try Tutorials
              </a>
              <a href="https://developer.algorand.org/" className="btn btn-outline" target="_blank" rel="noopener noreferrer">
                <ArrowRight size={20} />
                Visit Algorand Docs
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
