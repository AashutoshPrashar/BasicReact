import React from 'react';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

const Features: React.FC = () => {
  const features: Feature[] = [
    {
      icon: '⚡',
      title: 'Fast Performance',
      description: 'Built with React 18 for optimal performance and user experience.'
    },
    {
      icon: '📱',
      title: 'Responsive Design',
      description: 'Looks great on all devices - desktop, tablet, and mobile.'
    },
    {
      icon: '🎨',
      title: 'Modern UI',
      description: 'Beautiful gradients and glass morphism effects for a modern look.'
    },
    {
      icon: '🚀',
      title: 'Easy Deployment',
      description: 'Automatically deployed to GitHub Pages with GitHub Actions.'
    },
    {
      icon: '🔧',
      title: 'Customizable',
      description: 'Clean, modular code structure that\'s easy to modify and extend.'
    },
    {
      icon: '💡',
      title: 'Best Practices',
      description: 'Follows React best practices and modern development patterns.'
    }
  ];

  return (
    <section className="features" id="features">
      <div className="container">
        <h2>Features</h2>
        <div className="features-grid">
          {features.map((feature: Feature, index: number) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;