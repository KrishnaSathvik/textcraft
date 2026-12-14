import { ToolLayout } from '@/components/layouts/ToolLayout';
import { CheckCircle, Zap, Shield, Users, Code2 } from 'lucide-react';
import { useSEO } from '@/hooks/useSEO';

/**
 * Tool Comparisons page for TextCraft
 * 
 * This page compares TextCraft with other popular text processing tool websites.
 * Helps users understand the advantages of choosing TextCraft.
 */
export const Comparisons = () => {
  useSEO({
    title: 'TextCraft vs Other Text Processing Tools | Feature Comparison & Reviews',
    description: 'Compare TextCraft with other popular text processing tool websites. See why users choose TextCraft for privacy, speed, and comprehensive text processing.',
    keywords: 'text processing tools comparison, word counter comparison, case converter comparison, text diff comparison, lorem ipsum comparison, tool reviews, text utilities comparison',
    canonical: 'https://www.textcraft.dev/comparisons',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      'name': 'TextCraft vs Other Text Processing Tools',
      'description': 'Comprehensive comparison of TextCraft with other popular text processing tool websites.',
      'url': 'https://www.textcraft.dev/comparisons',
      'isPartOf': {
        '@type': 'WebSite',
        'name': 'TextCraft',
        'url': 'https://www.textcraft.dev'
      },
      'datePublished': '2025-01-04',
      'dateModified': '2025-01-04'
    }
  });

  // Kept deliberately factual: what each site is known for, and what TextCraft
  // offers. We don't publish ratings or claims about other sites' data
  // handling that we haven't verified — check each site's own policy.
  const competitors = [
    {
      name: 'WordCounter.net',
      url: 'https://wordcounter.net',
      focus: 'Dedicated word and character counter',
      bestFor: 'Quick word counts with keyword-density details',
      textcraftAdds: 'Case conversion, line-break cleanup, diffing, lorem ipsum and line sorting on the same site',
    },
    {
      name: 'TextFixer.com',
      url: 'https://textfixer.com',
      focus: 'Long-running collection of text formatting utilities',
      bestFor: 'Users who already know its individual utility pages',
      textcraftAdds: 'One consistent interface across six tools, with copy and download on each',
    },
    {
      name: 'Online-Utility.org',
      url: 'https://online-utility.org',
      focus: 'Broad catalogue of text and web utilities',
      bestFor: 'Niche one-off utilities outside everyday text cleanup',
      textcraftAdds: 'A small, focused toolset with live results as you type',
    },
    {
      name: 'DiffChecker.com',
      url: 'https://diffchecker.com',
      focus: 'Specialist comparison tool for text and other file types',
      bestFor: 'Heavy diffing work and comparing non-text files',
      textcraftAdds: 'Quick in-browser text diffs alongside the other everyday text tools',
    },
    {
      name: 'Lipsum.com',
      url: 'https://www.lipsum.com',
      focus: 'Classic lorem ipsum generator and history of the text',
      bestFor: 'Traditional Latin placeholder text',
      textcraftAdds: 'Tech and corporate placeholder styles, exact word/sentence counts and HTML output',
    },
  ];

  const comparisonFeatures = [
    {
      name: 'Text processing',
      description: 'Where the text you paste is processed',
      textcraft: 'Locally in your browser — never uploaded',
      competitors: 'Varies by site — check each privacy policy',
    },
    {
      name: 'Tool selection',
      description: 'Everyday text tools in one place',
      textcraft: '6 tools: counter, case, line breaks, diff, lorem ipsum, sorter',
      competitors: 'From single-purpose sites to large catalogues',
    },
    {
      name: 'Copy & download',
      description: 'Copy results to clipboard or download processed text',
      textcraft: 'On every tool, including both diff views',
      competitors: 'Varies by site',
    },
    {
      name: 'Offline use',
      description: 'Use the tools without a connection',
      textcraft: 'Pages you have visited keep working offline',
      competitors: 'Varies by site',
    },
    {
      name: 'Account',
      description: 'Sign-up required to use the tools',
      textcraft: 'No account needed',
      competitors: 'Varies by site',
    },
  ];

  return (
    <ToolLayout
      title="TextCraft vs Competitors"
      description="Compare TextCraft with other popular text processing tool websites. See why TextCraft is the best choice for privacy-focused, comprehensive text processing tools."
    >
      <div className="p-6 max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Why Choose TextCraft?</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover the key advantages that make TextCraft the preferred choice for 
            users who value privacy, performance, and comprehensive text processing functionality.
          </p>
        </div>

        {/* Key Advantages */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Key Advantages</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <Shield className="w-12 h-12 text-success mx-auto mb-4" />
              <h3 className="text-lg font-bold text-foreground mb-2">Privacy First</h3>
              <p className="text-sm text-muted-foreground">All processing happens locally in your browser. Your data never leaves your device.</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <Code2 className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-bold text-foreground mb-2">6 Essential Tools</h3>
              <p className="text-sm text-muted-foreground">Word counter, case converter, line breaks remover, diff checker, lorem ipsum generator, and text sorter — all in one place.</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <Zap className="w-12 h-12 text-warning mx-auto mb-4" />
              <h3 className="text-lg font-bold text-foreground mb-2">Lightning Fast</h3>
              <p className="text-sm text-muted-foreground">Built with modern technology for maximum performance and responsiveness.</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <Users className="w-12 h-12 text-info mx-auto mb-4" />
              <h3 className="text-lg font-bold text-foreground mb-2">No Registration</h3>
              <p className="text-sm text-muted-foreground">Use all tools immediately without creating an account or providing personal information.</p>
            </div>
          </div>
        </section>

        {/* Feature Comparison */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Feature Comparison</h2>
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-secondary">
                  <tr>
                    <th className="text-left p-4 font-semibold text-foreground">Feature</th>
                    <th className="text-left p-4 font-semibold text-foreground">TextCraft</th>
                    <th className="text-left p-4 font-semibold text-foreground">Other sites</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((feature, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-card' : 'bg-secondary/50'}>
                      <td className="p-4">
                        <div>
                          <h3 className="font-semibold text-foreground">{feature.name}</h3>
                          <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <span className="text-green-500 text-lg font-bold">✓</span>
                          <span className="text-success font-semibold">{feature.textcraft}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground">{feature.competitors}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Competitor Analysis */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Other Text Tool Sites</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {competitors.map((competitor) => (
              <div key={competitor.name} className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-bold text-foreground mb-2">{competitor.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{competitor.focus}</p>

                <div className="mb-4">
                  <h4 className="font-semibold text-foreground mb-1 text-sm">Best for</h4>
                  <p className="text-sm text-muted-foreground">{competitor.bestFor}</p>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-foreground mb-1 text-sm">What TextCraft adds</h4>
                  <p className="text-sm text-muted-foreground flex gap-2">
                    <CheckCircle className="w-4 h-4 text-success shrink-0 mt-0.5" />
                    {competitor.textcraftAdds}
                  </p>
                </div>

                <a
                  href={competitor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 text-sm font-medium"
                >
                  Visit {competitor.name} →
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose TextCraft */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Why Choose TextCraft?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">The Complete Solution</h3>
              <p className="text-muted-foreground mb-4">
                Instead of visiting multiple websites for different text processing tools, TextCraft provides 
                everything you need in one place. All tools share the same interface, making 
                your workflow more efficient and consistent.
              </p>
              <ul className="bullet-list text-muted-foreground">
                <li>No need to remember multiple URLs</li>
                <li>Consistent user experience across all tools</li>
                <li>Single source of truth for text processing</li>
                <li>Regular updates and new features</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">Privacy & Security</h3>
              <p className="text-muted-foreground mb-4">
                TextCraft processes everything locally in your browser. This means your sensitive text never leaves 
                your device, ensuring maximum privacy and security.
              </p>
              <ul className="bullet-list text-muted-foreground">
                <li>Your text is never uploaded or stored</li>
                <li>Only anonymous usage analytics — no ads</li>
                <li>Visited pages keep working offline</li>
                <li>No account creation required</li>
                <li>Your data stays on your device</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Experience the Difference?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Try TextCraft today and see why thousands of users choose us for their 
              daily text processing needs. Fast, secure, and privacy-focused tools that just work.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
              >
                <Code2 className="w-4 h-4" />
                Try TextCraft Now
              </a>
              <a
                href="/about"
                className="inline-flex items-center gap-2 border border-border text-foreground px-6 py-3 rounded-lg hover:bg-secondary transition-colors"
              >
                <Users className="w-4 h-4" />
                Learn More About Us
              </a>
            </div>
            <p className="text-sm text-muted-foreground mt-6">
              Questions? Contact us at <a href="mailto:textcraftdev@gmail.com" className="text-primary hover:underline">textcraftdev@gmail.com</a><br />
              Visit us at <a href="https://www.textcraft.dev" className="text-primary hover:underline">www.textcraft.dev</a>
            </p>
          </div>
        </section>
      </div>
    </ToolLayout>
  );
};
