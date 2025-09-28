import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Learn.css';
import { 
  BookOpen, 
  Code, 
  Lightbulb, 
  Shield, 
  Zap, 
  Globe,
  CheckCircle,
  Clock,
  Users,
  Star,
  ArrowRight,
  Play
} from 'lucide-react';

const Learn: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Modules', icon: BookOpen },
    { id: 'fundamentals', name: 'Fundamentals', icon: Lightbulb },
    { id: 'smart-contracts', name: 'Smart Contracts', icon: Code },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'performance', name: 'Performance', icon: Zap },
    { id: 'ecosystem', name: 'Ecosystem', icon: Globe },
  ];

  const learningModules = [
    {
      id: 1,
      title: 'Introduction to Blockchain Technology',
      category: 'fundamentals',
      difficulty: 'Beginner',
      duration: '2 hours',
      progress: 0,
      rating: 4.8,
      students: 1250,
      description: 'Learn the fundamental concepts of blockchain technology and how it works.',
      topics: ['Blockchain Basics', 'Decentralization', 'Cryptography', 'Consensus Mechanisms'],
      completed: false
    },
    {
      id: 2,
      title: 'Understanding Algorand Architecture',
      category: 'fundamentals',
      difficulty: 'Beginner',
      duration: '3 hours',
      progress: 25,
      rating: 4.9,
      students: 980,
      description: 'Deep dive into Algorand\'s unique Pure Proof of Stake consensus mechanism.',
      topics: ['PPoS Consensus', 'Block Production', 'Network Security', 'Finality'],
      completed: false
    },
    {
      id: 3,
      title: 'Getting Started with Algorand SDK',
      category: 'smart-contracts',
      difficulty: 'Intermediate',
      duration: '4 hours',
      progress: 60,
      rating: 4.7,
      students: 750,
      description: 'Learn how to interact with the Algorand network using the JavaScript SDK.',
      topics: ['Account Creation', 'Transaction Building', 'Network Interaction', 'Wallet Integration'],
      completed: false
    },
    {
      id: 4,
      title: 'Smart Contract Development with Puya',
      category: 'smart-contracts',
      difficulty: 'Intermediate',
      duration: '6 hours',
      progress: 0,
      rating: 4.6,
      students: 650,
      description: 'Build your first smart contract using Algorand TypeScript (Puya).',
      topics: ['Contract Structure', 'State Variables', 'Methods', 'Deployment'],
      completed: false
    },
    {
      id: 5,
      title: 'Advanced Smart Contract Patterns',
      category: 'smart-contracts',
      difficulty: 'Advanced',
      duration: '8 hours',
      progress: 0,
      rating: 4.8,
      students: 420,
      description: 'Learn advanced patterns and best practices for smart contract development.',
      topics: ['Design Patterns', 'Gas Optimization', 'Error Handling', 'Testing'],
      completed: false
    },
    {
      id: 6,
      title: 'Security Best Practices',
      category: 'security',
      difficulty: 'Intermediate',
      duration: '5 hours',
      progress: 0,
      rating: 4.9,
      students: 580,
      description: 'Essential security practices for building secure smart contracts.',
      topics: ['Common Vulnerabilities', 'Access Control', 'Input Validation', 'Auditing'],
      completed: false
    },
    {
      id: 7,
      title: 'Optimizing for Performance',
      category: 'performance',
      difficulty: 'Advanced',
      duration: '4 hours',
      progress: 0,
      rating: 4.5,
      students: 320,
      description: 'Techniques to optimize your smart contracts for maximum efficiency.',
      topics: ['Gas Optimization', 'State Management', 'Algorithm Efficiency', 'Benchmarking'],
      completed: false
    },
    {
      id: 8,
      title: 'Algorand Ecosystem Integration',
      category: 'ecosystem',
      difficulty: 'Intermediate',
      duration: '3 hours',
      progress: 0,
      rating: 4.7,
      students: 480,
      description: 'Integrate with popular Algorand services and tools.',
      topics: ['Indexer API', 'AlgoExplorer', 'Pera Wallet', 'Governance'],
      completed: false
    }
  ];

  const filteredModules = selectedCategory === 'all' 
    ? learningModules 
    : learningModules.filter(module => module.category === selectedCategory);

  return (
    <div className="learn-page">
      {/* Header Section */}
      <section className="section bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="section-title">Learn Algorand</h1>
            <p className="section-subtitle">
              Master Algorand blockchain development through our comprehensive learning modules. 
              From fundamentals to advanced concepts, we've got you covered.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="section">
        <div className="container">
          <motion.div 
            className="category-filter"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <Icon size={20} />
                  {category.name}
                </button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Learning Modules Grid */}
      <section className="section">
        <div className="container">
          <motion.div 
            className="learning-modules-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {filteredModules.map((module, index) => (
              <motion.div 
                key={module.id}
                className="learning-module"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="module-header">
                  <div className="module-meta">
                    <span className={`difficulty-badge ${module.difficulty.toLowerCase()}`}>
                      {module.difficulty}
                    </span>
                    <div className="module-stats">
                      <div className="module-stat">
                        <Clock size={14} />
                        <span>{module.duration}</span>
                      </div>
                      <div className="module-stat">
                        <Star size={14} />
                        <span>{module.rating}</span>
                      </div>
                      <div className="module-stat">
                        <Users size={14} />
                        <span>{module.students}</span>
                      </div>
                    </div>
                  </div>
                  <h3 className="module-title">{module.title}</h3>
                  <p className="module-description">{module.description}</p>
                </div>

                <div className="module-content">
                  <div className="module-topics">
                    <h4>What you'll learn:</h4>
                    <ul>
                      {module.topics.map((topic, topicIndex) => (
                        <li key={topicIndex}>
                          <CheckCircle size={16} />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {module.progress > 0 && (
                    <div className="progress-section">
                      <div className="progress-header">
                        <span>Progress</span>
                        <span>{module.progress}%</span>
                      </div>
                      <div className="progress-bar">
                        <div 
                          className="progress-fill" 
                          style={{ width: `${module.progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="module-actions">
                    {module.progress === 0 ? (
                      <button className="btn btn-primary btn-full">
                        <Play size={16} />
                        Start Learning
                      </button>
                    ) : module.progress === 100 ? (
                      <button className="btn btn-secondary btn-full">
                        <CheckCircle size={16} />
                        Completed
                      </button>
                    ) : (
                      <button className="btn btn-primary btn-full">
                        <Play size={16} />
                        Continue Learning
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Learning Path Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Recommended Learning Path</h2>
            <p className="section-subtitle">
              Follow our structured path to become an Algorand expert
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
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Foundation</h3>
                <p>Learn blockchain fundamentals and Algorand basics</p>
                <div className="step-modules">
                  <span className="module-count">2 modules</span>
                </div>
              </div>
            </div>

            <div className="path-connector" />

            <div className="path-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Development</h3>
                <p>Start building smart contracts and applications</p>
                <div className="step-modules">
                  <span className="module-count">3 modules</span>
                </div>
              </div>
            </div>

            <div className="path-connector" />

            <div className="path-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Advanced</h3>
                <p>Master advanced concepts and optimization</p>
                <div className="step-modules">
                  <span className="module-count">3 modules</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Learn;
