import React from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import Button from '../components/common/Button';

const NotFound = () => (
  <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
    <Compass className="w-14 h-14 text-pine-400 mb-4" />
    <h1 className="text-4xl font-display font-bold">404</h1>
    <p className="mt-2 text-ink/60 dark:text-paper/60">This page doesn&apos;t exist or may have moved.</p>
    <Link to="/"><Button className="mt-6">Back to Home</Button></Link>
  </div>
);

export default NotFound;
