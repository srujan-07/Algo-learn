# Algorand Learning Platform

A comprehensive web application designed to teach people about Algorand blockchain technology through interactive tutorials, smart contract examples, and hands-on learning modules.

## 🚀 Features

### 📚 Learning Modules
- **Blockchain Fundamentals**: Core concepts and Algorand architecture
- **Smart Contract Development**: Building contracts with Algorand TypeScript (Puya)
- **Security Best Practices**: Secure development patterns and auditing
- **Performance Optimization**: Efficient contract design and gas optimization
- **Ecosystem Integration**: Connecting with Algorand services and tools

### 🎯 Interactive Tutorials
- **Hello World Contract**: First steps in smart contract development
- **Account Creation**: Programmatic account management
- **Transaction Building**: Creating and sending different transaction types
- **NFT Smart Contract**: Complete NFT implementation with marketplace features
- **Security Patterns**: Advanced security implementations

### 💻 Smart Contract Examples
- **Real Code Examples**: Production-ready smart contracts from your project
- **Deployment Scripts**: Ready-to-use deployment configurations
- **Interaction Examples**: How to interact with deployed contracts
- **Integration Guide**: Connecting with your existing smart contracts

### 🎨 Modern UI/UX
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Dark/Light Themes**: Beautiful color schemes and animations
- **Interactive Elements**: Hover effects, transitions, and micro-interactions
- **Accessibility**: WCAG compliant design for all users

## 🛠️ Technology Stack

- **Frontend**: React 18 with TypeScript
- **Routing**: React Router DOM v6
- **Styling**: Custom CSS with modern design patterns
- **Animations**: Framer Motion for smooth transitions
- **Code Highlighting**: React Syntax Highlighter with VS Code themes
- **Icons**: Lucide React icon library
- **Blockchain**: Algorand SDK integration

## 📦 Installation

1. **Navigate to the frontend directory**:
   ```bash
   cd projects/digital_marketplace/frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Open your browser** and visit `http://localhost:3000`

### 🛠️ Troubleshooting

If you encounter the "Module not found" error:
- Make sure all dependencies are properly installed with `npm install`
- The application has been configured to work without the problematic Algorand TypeScript dependencies
- If you need Algorand SDK functionality, you can add it back later with compatible versions

## 🏗️ Project Structure

```
frontend/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Header.css
│   │   ├── Footer.tsx
│   │   └── Footer.css
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Home.css
│   │   ├── Learn.tsx
│   │   ├── Learn.css
│   │   ├── Tutorials.tsx
│   │   ├── Tutorials.css
│   │   ├── SmartContracts.tsx
│   │   ├── SmartContracts.css
│   │   ├── About.tsx
│   │   └── About.css
│   ├── App.tsx
│   ├── App.css
│   ├── index.tsx
│   └── index.css
├── package.json
└── README.md
```

## 🎯 Key Pages

### Home Page
- Hero section with call-to-action
- Feature highlights and statistics
- Learning path overview
- Community information

### Learn Page
- Comprehensive learning modules
- Progress tracking
- Difficulty levels (Beginner, Intermediate, Advanced)
- Interactive course cards

### Tutorials Page
- Step-by-step coding tutorials
- Interactive code examples
- Copy-to-clipboard functionality
- Syntax highlighting for TypeScript

### Smart Contracts Page
- Real smart contract examples from your project
- Code tabs (Contract, Deployment, Interaction)
- Contract deployment status
- Integration with your existing contracts

### About Page
- Mission and values
- Team and community information
- Algorand timeline
- Call-to-action sections

## 🔧 Customization

### Adding New Learning Modules
1. Update the `learningModules` array in `src/pages/Learn.tsx`
2. Add corresponding content and examples
3. Update the category filters as needed

### Adding New Tutorials
1. Update the `tutorials` array in `src/pages/Tutorials.tsx`
2. Add code examples to the `codeExamples` object
3. Include explanations and key concepts

### Integrating Your Smart Contracts
1. Update the `contracts` array in `src/pages/SmartContracts.tsx`
2. Add your contract code to the `contractCode` object
3. Include deployment and interaction examples

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Deploy!

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts to deploy

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📚 Learning Resources

- [Algorand Developer Documentation](https://developer.algorand.org/)
- [AlgoKit Documentation](https://github.com/algorandfoundation/algokit-cli)
- [Puya TypeScript Documentation](https://github.com/algorandfoundation/puya-ts/)
- [Algorand Community Forum](https://forum.algorand.org/)

## 🆘 Support

- **Documentation**: Check the official Algorand documentation
- **Community**: Join the Algorand Discord and Forum
- **Issues**: Report bugs and feature requests via GitHub issues

## 📄 License

This project is part of your digital marketplace project and follows the same licensing terms.

---

**Happy Learning! 🎉**

Start your Algorand development journey today with our comprehensive learning platform.
