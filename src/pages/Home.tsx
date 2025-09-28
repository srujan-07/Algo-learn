import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Home.css';
import { 
  BookOpen, 
  Code, 
  Lightbulb, 
  Zap, 
  Shield, 
  Globe, 
  ArrowRight,
  Play,
  Users,
  Award
} from 'lucide-react';

const Home: React.FC = () => {
  const features = [
    {
      icon: BookOpen,
      title: 'Interactive Learning',
      description: 'Learn Algorand concepts through hands-on tutorials and interactive examples.'
    },
    {
      icon: Code,
      title: 'Smart Contract Development',
      description: 'Build and deploy smart contracts using Algorand TypeScript and Puya.'
    },
    {
      icon: Lightbulb,
      title: 'Real-world Examples',
      description: 'Study actual smart contracts and learn from production-ready code.'
    },
    {
      icon: Zap,
      title: 'Fast & Efficient',
      description: 'Experience Algorand\'s high-performance blockchain with instant finality.'
    },
    {
      icon: Shield,
      title: 'Secure by Design',
      description: 'Learn about Algorand\'s Pure Proof of Stake consensus mechanism.'
    },
    {
      icon: Globe,
      title: 'Global Network',
      description: 'Connect with the worldwide Algorand developer community.'
    }
  ];

  const stats = [
    { number: '500+', label: 'Learning Modules' },
    { number: '50+', label: 'Smart Contracts' },
    { number: '1000+', label: 'Active Learners' },
    { number: '24/7', label: 'Support' }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>Master Algorand Blockchain Development</h1>
            <p>
              Learn to build on Algorand - the world's most advanced blockchain platform. 
              From basics to advanced smart contract development, start your journey today.
            </p>
            <div className="hero-buttons">
              <Link to="/learn" className="btn btn-primary">
                <Play size={20} />
                Start Learning
              </Link>
              <Link to="/tutorials" className="btn btn-secondary">
                View Tutorials
                <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section">
        <div className="container">
          <motion.div 
            className="grid grid-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={stat.label}
                className="stat-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Why Learn Algorand?</h2>
            <p className="section-subtitle">
              Algorand offers a unique combination of security, scalability, and sustainability 
              that makes it the perfect platform for building the future of finance.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div 
                  key={feature.title}
                  className="feature-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <div className="feature-icon">
                    <Icon size={32} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Learning Path Section */}
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Your Learning Journey</h2>
            <p className="section-subtitle">
              Follow our structured learning path from blockchain basics to advanced smart contract development.
            </p>
          </motion.div>

          <motion.div 
            className="learning-path"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="path-step">
              <div className="step-number">01</div>
              <div className="step-content">
                <h3>Blockchain Fundamentals</h3>
                <p>Understand the core concepts of blockchain technology and how Algorand works.</p>
                <Link to="/learn" className="step-link">
                  Start Fundamentals <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="path-step">
              <div className="step-number">02</div>
              <div className="step-content">
                <h3>Smart Contract Basics</h3>
                <p>Learn to write your first smart contracts using Algorand TypeScript.</p>
                <Link to="/tutorials" className="step-link">
                  Explore Tutorials <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="path-step">
              <div className="step-number">03</div>
              <div className="step-content">
                <h3>Advanced Development</h3>
                <p>Build complex applications and integrate with the Algorand ecosystem.</p>
                <Link to="/smart-contracts" className="step-link">
                  View Examples <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Community Section */}
      <section className="section bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="container">
          <motion.div
            className="community-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="community-text">
              <h2>Join the Algorand Community</h2>
              <p>
                Connect with thousands of developers, builders, and innovators who are 
                shaping the future of blockchain technology on Algorand.
              </p>
              <div className="community-features">
                <div className="community-feature">
                  <Users size={20} />
                  <span>Active Developer Community</span>
                </div>
                <div className="community-feature">
                  <Award size={20} />
                  <span>Recognition & Rewards</span>
                </div>
              </div>
              <Link to="/about" className="btn btn-primary">
                Learn More
              </Link>
            </div>
            <div className="community-visual">
              <div className="community-stats">
                <div className="community-stat">
                  <div className="stat-value">10,000+</div>
                  <div className="stat-label">Developers</div>
                </div>
                <div className="community-stat">
                  <div className="stat-value">500+</div>
                  <div className="stat-label">Projects</div>
                </div>
                <div className="community-stat">
                  <div className="stat-value">$2B+</div>
                  <div className="stat-label">TVL</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
