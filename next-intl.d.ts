import 'next-intl';

declare module 'next-intl' {
  interface Messages {
    nav: {
      home: string;
      administration: string;
      faculty: string;
      students: string;
      aiTutors: string;
      coaching: string;
      resources: string;
    };
    home: {
      hero: {
        title: string;
        description: string;
        ctaPrimary: string;
        ctaSecondary: string;
      };
      stats: {
        learners: string;
        institutes: string;
      };
      cards: {
        governance: string;
        learning: string;
        reach: string;
      };
    };
    language: {
      english: string;
      hindi: string;
      marathi: string;
    };
  }
}
