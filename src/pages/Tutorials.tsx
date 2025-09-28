import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Tutorials.css';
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
  FileText
} from 'lucide-react';

const Tutorials: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [activeTutorial, setActiveTutorial] = useState('hello-world');

  const tutorials = [
    {
      id: 'hello-world',
      title: 'Hello World Smart Contract',
      difficulty: 'Beginner',
      duration: '15 min',
      description: 'Create your first smart contract on Algorand using Puya TypeScript.',
      category: 'smart-contracts',
      icon: Code
    },
    {
      id: 'account-creation',
      title: 'Creating Algorand Accounts',
      difficulty: 'Beginner',
      duration: '10 min',
      description: 'Learn how to create and manage Algorand accounts programmatically.',
      category: 'fundamentals',
      icon: BookOpen
    },
    {
      id: 'transaction-basics',
      title: 'Building Transactions',
      difficulty: 'Intermediate',
      duration: '20 min',
      description: 'Understand how to create and send different types of transactions.',
      category: 'fundamentals',
      icon: Zap
    },
    {
      id: 'nft-contract',
      title: 'NFT Smart Contract',
      difficulty: 'Intermediate',
      duration: '30 min',
      description: 'Build a complete NFT contract with minting and transfer functionality.',
      category: 'smart-contracts',
      icon: Lightbulb
    },
    {
      id: 'security-patterns',
      title: 'Security Best Practices',
      difficulty: 'Advanced',
      duration: '25 min',
      description: 'Implement security patterns and access controls in your contracts.',
      category: 'security',
      icon: Shield
    }
  ];

  const codeExamples = {
    'hello-world': {
      title: 'Hello World Contract',
      description: 'A simple smart contract that stores and retrieves a greeting message.',
      code: `// HelloWorld.algo.ts
import { Contract, GlobalState } from '@algorandfoundation/algorand-typescript';

export class HelloWorld extends Contract {
  // Global state variable to store the greeting
  greeting = GlobalState<string>();

  // Method to set the greeting
  setGreeting(message: string): void {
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
}`,
      explanation: [
        'This contract demonstrates basic state management in Algorand smart contracts.',
        'The `greeting` variable is a global state variable that persists across transactions.',
        'Methods like `setGreeting`, `getGreeting`, and `clearGreeting` provide the contract interface.',
        'All methods are public and can be called by any account.'
      ]
    },
    'account-creation': {
      title: 'Account Creation',
      description: 'Creating Algorand accounts using the JavaScript SDK.',
      code: `import { generateAccount } from 'algosdk';

// Generate a new account
const account = generateAccount();

console.log('Address:', account.addr);
console.log('Private Key:', account.sk);

// Create an account with mnemonic
const { mnemonic } = account;

// Restore account from mnemonic
import { mnemonicToSecretKey } from 'algosdk';
const restoredAccount = mnemonicToSecretKey(mnemonic);

console.log('Restored Address:', restoredAccount.addr);`,
      explanation: [
        'The `generateAccount()` function creates a new Algorand account with a unique address and private key.',
        'Each account has a 58-character base32 address and a 64-byte private key.',
        'The mnemonic phrase can be used to restore the account on any device.',
        'Keep your private keys and mnemonics secure - they control access to your funds.'
      ]
    },
    'transaction-basics': {
      title: 'Transaction Building',
      description: 'Creating and sending different types of Algorand transactions.',
      code: `import { 
  makePaymentTxnWithSuggestedParams,
  makeAssetTransferTxnWithSuggestedParams,
  makeApplicationOptInTxn,
  waitForConfirmation
} from 'algosdk';

// Payment transaction
const paymentTxn = makePaymentTxnWithSuggestedParams(
  from,           // sender address
  to,             // receiver address
  amount,         // amount in microAlgos
  closeRemainderTo, // optional: close account
  note,           // optional: transaction note
  suggestedParams // network parameters
);

// Asset transfer transaction
const assetTxn = makeAssetTransferTxnWithSuggestedParams(
  from,
  to,
  closeRemainderTo,
  revocationTarget,
  amount,
  assetIndex,
  note,
  suggestedParams
);

// Application opt-in transaction
const optInTxn = makeApplicationOptInTxn(
  from,
  suggestedParams,
  appIndex
);

// Sign and send transaction
const signedTxn = paymentTxn.signTxn(privateKey);
const txId = await algodClient.sendRawTransaction(signedTxn).do();
const result = await waitForConfirmation(algodClient, txId, 4);`,
      explanation: [
        'Payment transactions transfer ALGO tokens between accounts.',
        'Asset transfer transactions move ASAs (Algorand Standard Assets) like NFTs or tokens.',
        'Application opt-in transactions allow accounts to interact with smart contracts.',
        'All transactions must be signed with the sender\'s private key before being submitted.'
      ]
    }
  };

  const copyToClipboard = async (code: string, tutorialId: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(tutorialId);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  const currentExample = codeExamples[activeTutorial as keyof typeof codeExamples];

  return (
    <div className="tutorials-page">
      {/* Header Section */}
      <section className="section bg-gradient-to-r from-green-50 to-blue-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="section-title">Interactive Tutorials</h1>
            <p className="section-subtitle">
              Learn by doing! Follow our step-by-step tutorials with real code examples 
              and interactive demonstrations.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container">
        <div className="tutorials-layout">
          {/* Tutorial Sidebar */}
          <motion.aside 
            className="tutorials-sidebar"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3>Tutorials</h3>
            <div className="tutorial-list">
              {tutorials.map((tutorial) => {
                const Icon = tutorial.icon;
                return (
                  <button
                    key={tutorial.id}
                    className={`tutorial-item ${activeTutorial === tutorial.id ? 'active' : ''}`}
                    onClick={() => setActiveTutorial(tutorial.id)}
                  >
                    <div className="tutorial-icon">
                      <Icon size={20} />
                    </div>
                    <div className="tutorial-info">
                      <h4>{tutorial.title}</h4>
                      <div className="tutorial-meta">
                        <span className={`difficulty ${tutorial.difficulty.toLowerCase()}`}>
                          {tutorial.difficulty}
                        </span>
                        <span className="duration">{tutorial.duration}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.aside>

          {/* Tutorial Content */}
          <motion.main 
            className="tutorial-content"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {currentExample && (
              <div className="tutorial-detail">
                <div className="tutorial-header">
                  <h2>{currentExample.title}</h2>
                  <p className="tutorial-description">{currentExample.description}</p>
                </div>

                <div className="code-section">
                  <div className="code-header">
                    <div className="code-title">
                      <Terminal size={20} />
                      <span>Code Example</span>
                    </div>
                    <button
                      className="copy-btn"
                      onClick={() => copyToClipboard(currentExample.code, activeTutorial)}
                    >
                      {copiedCode === activeTutorial ? (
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
                      {currentExample.code}
                    </SyntaxHighlighter>
                  </div>
                </div>

                <div className="explanation-section">
                  <div className="explanation-header">
                    <Lightbulb size={20} />
                    <h3>Key Concepts</h3>
                  </div>
                  <ul className="explanation-list">
                    {currentExample.explanation.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="tutorial-actions">
                  <button className="btn btn-primary">
                    <Play size={16} />
                    Run Code
                  </button>
                  <button className="btn btn-secondary">
                    <FileText size={16} />
                    View Documentation
                  </button>
                  <button className="btn btn-outline">
                    <ArrowRight size={16} />
                    Next Tutorial
                  </button>
                </div>
              </div>
            )}
          </motion.main>
        </div>
      </div>

      {/* Additional Resources */}
      <section className="section bg-gray-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Additional Resources</h2>
            <div className="grid grid-3">
              <div className="resource-card">
                <div className="resource-icon">
                  <BookOpen size={32} />
                </div>
                <h3>Documentation</h3>
                <p>Comprehensive guides and API references for Algorand development.</p>
                <a href="https://developer.algorand.org/" className="resource-link">
                  Visit Docs <ArrowRight size={16} />
                </a>
              </div>

              <div className="resource-card">
                <div className="resource-icon">
                  <Code size={32} />
                </div>
                <h3>Code Examples</h3>
                <p>Browse our repository of real-world smart contract examples.</p>
                <a href="/smart-contracts" className="resource-link">
                  View Examples <ArrowRight size={16} />
                </a>
              </div>

              <div className="resource-card">
                <div className="resource-icon">
                  <Lightbulb size={32} />
                </div>
                <h3>Best Practices</h3>
                <p>Learn from the community's best practices and design patterns.</p>
                <a href="/learn" className="resource-link">
                  Learn More <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Tutorials;
