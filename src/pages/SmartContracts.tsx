import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './SmartContracts.css';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { 
  Code, 
  Play, 
  Copy, 
  Check,
  Lightbulb,
  BookOpen,
  Zap,
  Shield,
  ArrowRight,
  Terminal,
  FileText,
  ExternalLink,
  Download,
  Eye
} from 'lucide-react';

const SmartContracts: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [activeContract, setActiveContract] = useState('hello-world');
  const [activeTab, setActiveTab] = useState('contract');

  const contracts = [
    {
      id: 'hello-world',
      title: 'Hello World Contract',
      description: 'A simple contract demonstrating basic state management and method calls.',
      difficulty: 'Beginner',
      category: 'tutorial',
      features: ['Global State', 'Basic Methods', 'String Operations'],
      deployed: true,
      address: 'ABC123...XYZ789'
    },
    {
      id: 'calculator',
      title: 'Calculator Contract',
      description: 'A mathematical operations contract with basic arithmetic functions.',
      difficulty: 'Beginner',
      category: 'utility',
      features: ['Arithmetic Operations', 'Error Handling', 'Input Validation'],
      deployed: true,
      address: 'DEF456...UVW012'
    },
    {
      id: 'token-contract',
      title: 'Custom Token Contract',
      description: 'A complete token implementation with minting, burning, and transfer capabilities.',
      difficulty: 'Intermediate',
      category: 'token',
      features: ['Token Minting', 'Burn Functionality', 'Transfer Logic', 'Balance Tracking'],
      deployed: false,
      address: null
    },
    {
      id: 'nft-marketplace',
      title: 'NFT Marketplace',
      description: 'A decentralized marketplace for buying and selling NFTs with escrow functionality.',
      difficulty: 'Advanced',
      category: 'marketplace',
      features: ['NFT Minting', 'Auction System', 'Escrow Logic', 'Royalty Distribution'],
      deployed: false,
      address: null
    }
  ];

  const contractCode = {
    'hello-world': {
      contract: `// HelloWorld.algo.ts
import { Contract, GlobalState } from '@algorandfoundation/algorand-typescript';

export class HelloWorld extends Contract {
  // Global state variable to store the greeting
  greeting = GlobalState<string>();

  // Method to set the greeting
  setGreeting(message: string): void {
    // Validate input
    if (message.length === 0) {
      throw new Error("Greeting cannot be empty");
    }
    
    this.greeting.value = message;
  }

  // Method to get the greeting
  getGreeting(): string {
    return this.greeting.value;
  }

  // Method to clear the greeting
  clearGreeting(): void {
    this.greeting.value = "";
  }

  // Method to get greeting length
  getGreetingLength(): number {
    return this.greeting.value.length;
  }
}`,
      deployment: `// deploy-config.ts
import { HelloWorld } from './hello_world/contract.algo';
import { AlgorandClient, AlgorandNodeConfig } from '@algorandfoundation/algokit-utils';

export async function deployHelloWorld(): Promise<void> {
  const algodConfig: AlgorandNodeConfig = {
    server: process.env.ALGOD_SERVER || 'http://localhost:4001',
    port: process.env.ALGOD_PORT || '4001',
    token: process.env.ALGOD_TOKEN || 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  };

  const algorand = AlgorandClient.defaultLocalNet(algodConfig);
  
  // Deploy the contract
  const app = await algorand.application.new()
    .app(HelloWorld)
    .deploy();
    
  console.log('HelloWorld contract deployed at:', app.appId);
}`,
      interaction: `// Interaction Example
import { HelloWorldClient } from './HelloWorldClient';

async function interactWithContract() {
  const client = new HelloWorldClient({
    resolveBy: 'id',
    id: 123, // Your deployed app ID
  });

  // Set a greeting
  await client.setGreeting({ message: "Hello, Algorand!" });
  
  // Get the greeting
  const greeting = await client.getGreeting();
  console.log('Current greeting:', greeting.result);
  
  // Get greeting length
  const length = await client.getGreetingLength();
  console.log('Greeting length:', length.result);
}`
    },
    'calculator': {
      contract: `// Calculator.algo.ts
import { Contract, GlobalState } from '@algorandfoundation/algorand-typescript';

export class Calculator extends Contract {
  // Store the last result
  lastResult = GlobalState<number>();

  // Add two numbers
  add(a: number, b: number): number {
    const result = a + b;
    this.lastResult.value = result;
    return result;
  }

  // Subtract two numbers
  subtract(a: number, b: number): number {
    const result = a - b;
    this.lastResult.value = result;
    return result;
  }

  // Multiply two numbers
  multiply(a: number, b: number): number {
    const result = a * b;
    this.lastResult.value = result;
    return result;
  }

  // Divide two numbers
  divide(a: number, b: number): number {
    if (b === 0) {
      throw new Error("Division by zero is not allowed");
    }
    const result = a / b;
    this.lastResult.value = result;
    return result;
  }

  // Get the last result
  getLastResult(): number {
    return this.lastResult.value;
  }

  // Clear the last result
  clearResult(): void {
    this.lastResult.value = 0;
  }
}`,
      deployment: `// Deploy Calculator Contract
import { Calculator } from './calculator/contract.algo';

export async function deployCalculator(): Promise<void> {
  const algorand = AlgorandClient.defaultLocalNet();
  
  const app = await algorand.application.new()
    .app(Calculator)
    .deploy();
    
  console.log('Calculator contract deployed at:', app.appId);
}`,
      interaction: `// Calculator Interaction
import { CalculatorClient } from './CalculatorClient';

async function useCalculator() {
  const client = new CalculatorClient({
    resolveBy: 'id',
    id: 456, // Your deployed app ID
  });

  // Perform calculations
  const sum = await client.add({ a: 10, b: 5 });
  console.log('10 + 5 =', sum.result);
  
  const product = await client.multiply({ a: 6, b: 7 });
  console.log('6 × 7 =', product.result);
  
  // Get last result
  const lastResult = await client.getLastResult();
  console.log('Last result:', lastResult.result);
}`
    }
  };

  const copyToClipboard = async (code: string, contractId: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(contractId);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  const currentContract = contracts.find(c => c.id === activeContract);
  const currentCode = contractCode[activeContract as keyof typeof contractCode];

  return (
    <div className="smart-contracts-page">
      {/* Header Section */}
      <section className="section bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="section-title">Smart Contract Examples</h1>
            <p className="section-subtitle">
              Explore real smart contracts built with Algorand TypeScript (Puya). 
              Learn from production-ready code and deploy your own contracts.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container">
        <div className="contracts-layout">
          {/* Contract Sidebar */}
          <motion.aside 
            className="contracts-sidebar"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3>Smart Contracts</h3>
            <div className="contract-list">
              {contracts.map((contract) => (
                <button
                  key={contract.id}
                  className={`contract-item ${activeContract === contract.id ? 'active' : ''}`}
                  onClick={() => setActiveContract(contract.id)}
                >
                  <div className="contract-header">
                    <h4>{contract.title}</h4>
                    <span className={`difficulty ${contract.difficulty.toLowerCase()}`}>
                      {contract.difficulty}
                    </span>
                  </div>
                  <p className="contract-description">{contract.description}</p>
                  <div className="contract-meta">
                    <span className={`status ${contract.deployed ? 'deployed' : 'not-deployed'}`}>
                      {contract.deployed ? 'Deployed' : 'Not Deployed'}
                    </span>
                    <span className="category">{contract.category}</span>
                  </div>
                </button>
              ))}
            </div>
          </motion.aside>

          {/* Contract Content */}
          <motion.main 
            className="contract-content"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {currentContract && currentCode && (
              <div className="contract-detail">
                <div className="contract-header">
                  <div className="contract-title-section">
                    <h2>{currentContract.title}</h2>
                    <div className="contract-badges">
                      <span className={`difficulty-badge ${currentContract.difficulty.toLowerCase()}`}>
                        {currentContract.difficulty}
                      </span>
                      <span className="category-badge">{currentContract.category}</span>
                      {currentContract.deployed && (
                        <span className="deployed-badge">
                          <Check size={16} />
                          Deployed
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="contract-description">{currentContract.description}</p>
                  
                  {currentContract.deployed && currentContract.address && (
                    <div className="contract-address">
                      <strong>Contract Address:</strong>
                      <code>{currentContract.address}</code>
                      <button className="copy-address-btn">
                        <Copy size={16} />
                      </button>
                    </div>
                  )}
                </div>

                <div className="contract-features">
                  <h3>Features</h3>
                  <div className="features-grid">
                    {currentContract.features.map((feature, index) => (
                      <div key={index} className="feature-tag">
                        <Zap size={16} />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Code Tabs */}
                <div className="code-section">
                  <div className="code-tabs">
                    <button
                      className={`tab-btn ${activeTab === 'contract' ? 'active' : ''}`}
                      onClick={() => setActiveTab('contract')}
                    >
                      <Code size={16} />
                      Contract Code
                    </button>
                    <button
                      className={`tab-btn ${activeTab === 'deployment' ? 'active' : ''}`}
                      onClick={() => setActiveTab('deployment')}
                    >
                      <Terminal size={16} />
                      Deployment
                    </button>
                    <button
                      className={`tab-btn ${activeTab === 'interaction' ? 'active' : ''}`}
                      onClick={() => setActiveTab('interaction')}
                    >
                      <Play size={16} />
                      Interaction
                    </button>
                  </div>

                  <div className="code-content">
                    <div className="code-header">
                      <div className="code-title">
                        <FileText size={20} />
                        <span>{activeTab === 'contract' ? 'Smart Contract' : 
                               activeTab === 'deployment' ? 'Deployment Script' : 
                               'Interaction Example'}</span>
                      </div>
                      <button
                        className="copy-btn"
                        onClick={() => copyToClipboard(currentCode[activeTab as keyof typeof currentCode], activeContract)}
                      >
                        {copiedCode === activeContract ? (
                          <>
                            <Check size={16} />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy size={16} />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                    
                    <div className="code-block">
                      <SyntaxHighlighter
                        language="typescript"
                        style={vscDarkPlus}
                        customStyle={{
                          margin: 0,
                          borderRadius: '8px',
                          fontSize: '14px',
                          lineHeight: '1.5'
                        }}
                      >
                        {currentCode[activeTab as keyof typeof currentCode]}
                      </SyntaxHighlighter>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="contract-actions">
                  <button className="btn btn-primary">
                    <Play size={16} />
                    Deploy Contract
                  </button>
                  <button className="btn btn-secondary">
                    <Eye size={16} />
                    View on AlgoExplorer
                  </button>
                  <button className="btn btn-outline">
                    <Download size={16} />
                    Download Code
                  </button>
                </div>
              </div>
            )}
          </motion.main>
        </div>
      </div>

      {/* Integration Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Integration with Your Project</h2>
            <p className="section-subtitle">
              These smart contracts are part of your digital marketplace project
            </p>
          </motion.div>

          <div className="grid grid-2">
            <div className="integration-card">
              <div className="integration-icon">
                <Code size={32} />
              </div>
              <h3>Your Smart Contracts</h3>
              <p>
                The contracts shown here are already part of your project structure. 
                They're located in the <code>smart_contracts/</code> directory.
              </p>
              <ul>
                <li>HelloWorld contract for basic functionality</li>
                <li>Calculator contract for mathematical operations</li>
                <li>Ready for deployment and testing</li>
              </ul>
            </div>

            <div className="integration-card">
              <div className="integration-icon">
                <Lightbulb size={32} />
              </div>
              <h3>Next Steps</h3>
              <p>
                Build upon these examples to create your digital marketplace features:
              </p>
              <ul>
                <li>Product listing and management</li>
                <li>Payment processing and escrow</li>
                <li>User reputation and reviews</li>
                <li>NFT integration for digital goods</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SmartContracts;
