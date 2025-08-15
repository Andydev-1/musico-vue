import reveal from '@/directives/reveal.js';

export default function install(app) {
  app.directive('reveal', reveal);
}


