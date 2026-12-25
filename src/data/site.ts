import type { Folder } from '../terminal/shell';

/** The small website that the lessons about files and paths talk about. */
export const site: Folder = {
  images: { 'cake.jpg': '(a photo of a cake)', 'logo.png': '(the logo)' },
  pages: { 'about.html': '<h1>About us</h1>', 'contact.html': '<h1>Write to us</h1>' },
  'index.html': '<h1>Recipes</h1>',
  'style.css': 'h1 { color: tomato; }',
};

/** Where that website is kept on the pretend computer. */
export const siteFolder = '/home/student/projects/recipes';
