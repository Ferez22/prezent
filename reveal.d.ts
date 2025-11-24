declare module 'reveal.js' {
  export interface RevealOptions {
    plugins?: any[];
    embedded?: boolean;
    [key: string]: any;
  }

  export default class Reveal {
    constructor(options?: RevealOptions);
    initialize(): Promise<void>;
    destroy(): void;
    [key: string]: any;
  }
}

declare module 'reveal.js/plugin/markdown/markdown.esm.js' {
  const Markdown: any;
  export default Markdown;
}

