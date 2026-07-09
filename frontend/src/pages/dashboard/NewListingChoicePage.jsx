import React from 'react';
import { Link } from 'react-router-dom';
import { Package, Briefcase, ArrowRight } from 'lucide-react';
import Card from '../../components/common/Card';
import PageHeader from '../../components/common/PageHeader';

const choices = [
  {
    to: '/dashboard/products/new',
    icon: Package,
    gradient: 'from-blue-400 to-indigo-600',
    title: 'Product Listing',
    desc: 'Sell an item you own — electronics, furniture, clothing, and more.',
  },
  {
    to: '/dashboard/services/new',
    icon: Briefcase,
    gradient: 'from-pine-400 to-pine-700',
    title: 'Service Listing',
    desc: 'Offer your skills — design, development, photography, tutoring, and more.',
  },
];

const NewListingChoicePage = () => (
  <div>
    <PageHeader
      title="Create a Listing"
      description="Choose what you would like to list on the marketplace."
    />
    <div className="grid sm:grid-cols-2 gap-5 max-w-2xl">
      {choices.map(({ to, icon: Icon, gradient, title, desc }) => (
        <Link key={to} to={to}>
          <Card className="p-7 group cursor-pointer" hover>
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white mb-5 shadow-soft group-hover:scale-105 transition-transform`}>
              <Icon className="w-7 h-7" />
            </div>
            <h2 className="font-display font-semibold text-base">{title}</h2>
            <p className="mt-1.5 text-sm text-ink/55 dark:text-paper/55 leading-relaxed">{desc}</p>
            <span className="inline-flex items-center gap-1 mt-4 text-xs font-semibold text-pine-600 dark:text-pine-300">
              Get started <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Card>
        </Link>
      ))}
    </div>
  </div>
);

export default NewListingChoicePage;
