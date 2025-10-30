# BasicReact

A beautiful, modern React application with TypeScript and Vite, featuring a clean design and smooth animations. This project demonstrates best practices for modern React development and automated deployment to GitHub Pages.

## 🚀 Live Demo

Visit the live application: [https://AashutoshPrashar.github.io/BasicReact](https://AashutoshPrashar.github.io/BasicReact)

## ✨ Features

- **Modern React 18**: Built with the latest React features and hooks
- **TypeScript**: Full TypeScript support for type safety and better DX
- **Lightning Fast**: Powered by Vite for instant HMR and fast builds
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Beautiful UI**: Glass morphism effects and smooth animations
- **Component-Based**: Modular, reusable TypeScript components
- **Automated Deployment**: GitHub Actions for seamless deployment
- **Modern Testing**: Vitest with React Testing Library

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, CSS3, HTML5
- **Build Tool**: Vite
- **Language**: TypeScript
- **Deployment**: GitHub Pages
- **CI/CD**: GitHub Actions
- **Testing**: Vitest, React Testing Library
- **Linting**: ESLint with TypeScript support

## 📦 Installation & Setup

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn
- Git

### Local Development

1. **Clone the repository**

   ```bash
   git clone https://github.com/AashutoshPrashar/BasicReact.git
   cd BasicReact
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

### Available Scripts

- `npm run dev` - Starts the Vite development server with HMR
- `npm run build` - Builds the app for production using TypeScript and Vite
- `npm run preview` - Preview the built app locally
- `npm run test` - Runs tests with Vitest
- `npm run test:ui` - Runs tests with Vitest UI
- `npm run deploy` - Deploys the built app to GitHub Pages

## 🚀 Deployment to GitHub Pages

This project is configured for automatic deployment to GitHub Pages using GitHub Actions.

### Automatic Deployment (Recommended)

1. **Push to main branch**

   ```bash
   git add .
   git commit -m "Your commit message"
   git push origin main
   ```

2. **GitHub Actions will automatically:**
   - Install dependencies
   - Run tests
   - Build the project
   - Deploy to GitHub Pages

### Manual Deployment

If you prefer manual deployment:

```bash
npm run deploy
```

### Setting Up GitHub Pages

1. Go to your repository on GitHub
2. Navigate to **Settings** → **Pages**
3. Under **Source**, select **Deploy from a branch**
4. Choose **gh-pages** branch
5. Click **Save**

The site will be available at: `https://yourusername.github.io/BasicReact`

## 📁 Project Structure

```
BasicReact/
├── public/
│   ├── favicon.ico         # Favicon
│   └── manifest.json       # Web app manifest
├── src/
│   ├── components/         # TypeScript React components
│   │   ├── Header.tsx     # Navigation header
│   │   ├── Hero.tsx       # Hero section
│   │   ├── Features.tsx   # Features grid
│   │   └── Footer.tsx     # Footer component
│   ├── App.tsx            # Main App component
│   ├── App.css            # Main styles
│   ├── App.test.tsx       # App tests with Vitest
│   ├── main.tsx           # Vite entry point
│   ├── index.css          # Global styles
│   ├── vite-env.d.ts      # Vite environment types
│   ├── setupTests.ts      # Test setup
│   └── reportWebVitals.ts # Performance monitoring
├── .github/
│   └── workflows/
│       └── deploy.yml     # GitHub Actions workflow
├── index.html             # Vite HTML template (root level)
├── vite.config.ts         # Vite configuration
├── tsconfig.json          # TypeScript configuration
├── tsconfig.node.json     # TypeScript config for Node files
├── package.json           # Dependencies and scripts
└── README.md             # This file
```

## 🎨 Customization

### Updating Colors

Modify the CSS gradients in `src/App.css`:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Adding New Components

1. Create a new TypeScript file in `src/components/` (e.g., `NewComponent.tsx`)
2. Define proper TypeScript interfaces for props
3. Import and use it in `App.tsx`
4. Add corresponding styles in `App.css`

### Modifying Content

- Update hero text in `src/components/Hero.tsx`
- Modify features in `src/components/Features.tsx`
- Change navigation in `src/components/Header.tsx`

### TypeScript Benefits

- **Type Safety**: Catch errors at compile time
- **Better IntelliSense**: Enhanced autocomplete and refactoring
- **Documentation**: Interfaces serve as living documentation

## 🧪 Testing

Run the test suite with Vitest:

```bash
npm run test
```

Run tests with UI:

```bash
npm run test:ui
```

The project includes basic tests for:

- Component rendering
- Text content verification
- Navigation elements

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙋‍♂️ Support

If you have any questions or run into issues:

1. Check the [GitHub Issues](https://github.com/AashutoshPrashar/BasicReact/issues)
2. Create a new issue if needed
3. Contact the maintainer

## 🌟 Acknowledgments

- React team for the amazing framework
- GitHub for hosting and CI/CD
- Create React App for the build toolchain

---

**Happy coding! 🚀**
