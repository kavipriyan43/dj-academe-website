
export interface Article {
  id: string;
  title: string;
  authors: string[];
  abstract: string;
  date: string;
  doi: string;
  keywords: string[];
  journal: string;
  category: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  isbn: string;
  category: string;
  coverImage: string;
}

export interface SubmissionData {
  type: 'Manuscript' | 'Book';
  fullName: string;
  email: string;
  title: string;
  abstract: string;
  files: FileList | null;
}

export enum Page {
  Home = '/',
  Journal = '/journal',
  Information = '/information',
  Books = '/books',
  About = '/about',
  Contact = '/contact',
  Articles = '/articles',
  Submit = '/submit'
}
