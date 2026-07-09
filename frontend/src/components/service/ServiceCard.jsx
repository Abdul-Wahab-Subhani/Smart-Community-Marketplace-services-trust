import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Clock, Briefcase } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Avatar from '../common/Avatar';
import StarRating from '../common/StarRating';
import { formatCurrency } from '../../utils/formatters';
import { useAuth } from '../../context/AuthContext';
import * as favoriteService from '../../services/favoriteService';
import toast from 'react-hot-toast';

/* Deterministic gradient palette from the category name so every
   placeholder looks intentional instead of generic grey. */
const CATEGORY_GRADIENTS = {
  'Graphic Designing':  'from-violet-400/80 to-purple-600/80',
  'Web Development':    'from-cyan-400/80 to-blue-600/80',
  'Photography':        'from-amber-400/80 to-orange-600/80',
  'Home Services':      'from-emerald-400/80 to-teal-600/80',
  'Tutoring':           'from-lime-400/80 to-green-600/80',
  'Content Writing':    'from-sky-400/80 to-indigo-600/80',
  'Digital Marketing':  'from-rose-400/80 to-pink-600/80',
  'Video Editing':      'from-fuchsia-400/80 to-purple-700/80',
  'Other':              'from-pine-400/80 to-pine-700/80',
};
const getGradient = (cat) => CATEGORY_GRADIENTS[cat] || 'from-pine-400/80 to-pine-700/80';

const ServiceCard = ({ service, isFavorited: initialFav = false, showStatus = false }) => {
  const { user } = useAuth();
  const [favorited, setFavorited] = useState(initialFav);
  const [busy, setBusy] = useState(false);

  const toggleFav = async (e) => {
    e.preventDefault();
    if (!user) return toast.error('Log in to save favorites');
    setBusy(true);
    try {
      const res = await favoriteService.toggleFavorite('Service', service._id);
      setFavorited(res.data.favorited);
    } catch {
      toast.error('Could not update favorite');
    } finally {
      setBusy(false);
    }
  };

  const hasImage = service.portfolioImages?.length > 0;

  return (
    <Card className="overflow-hidden group" hover>
      <Link to={`/services/${service._id}`}>
        {/* Thumbnail */}
        <div className={`relative h-44 overflow-hidden ${!hasImage ? `bg-gradient-to-br ${getGradient(service.category)}` : ''}`}>
          {hasImage ? (
            <img
              src={service.portfolioImages[0]}
              alt={service.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            /* Styled placeholder with icon + category */
            <div className="w-full h-full flex flex-col items-center justify-center gap-2">
              <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                <Briefcase className="w-7 h-7 text-white" />
              </div>
              <span className="text-white/80 text-xs font-medium px-3 text-center leading-tight">
                {service.category}
              </span>
            </div>
          )}

          {showStatus && (
            <div className="absolute top-2 left-2">
              <Badge status={service.status}>{service.status}</Badge>
            </div>
          )}
          <button
            onClick={toggleFav}
            disabled={busy}
            aria-label="Toggle favorite"
            className="absolute top-2 right-2 p-1.5 rounded-full bg-white/85 dark:bg-pine-900/75 backdrop-blur hover:scale-110 transition-transform shadow-sm"
          >
            <Heart className={`w-4 h-4 ${favorited ? 'fill-clay-500 text-clay-500' : 'text-ink/50 dark:text-paper/50'}`} />
          </button>
          <div className="absolute bottom-2 left-2">
            <Badge status="default">{service.category}</Badge>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 space-y-2">
          <h3 className="font-semibold text-sm line-clamp-1">{service.title}</h3>
          <StarRating rating={service.ratingAvg} count={service.ratingCount} />
          <div className="flex items-center justify-between">
            <p className="font-mono text-lg font-bold text-pine-700 dark:text-pine-300">
              {formatCurrency(service.price)}
              <span className="text-xs font-body font-normal text-ink/50 dark:text-paper/50">
                {service.priceType === 'hourly' ? '/hr' : ''}
              </span>
            </p>
            <span className="inline-flex items-center gap-1 text-xs text-ink/50 dark:text-paper/50">
              <Clock className="w-3 h-3" />{service.deliveryTimeDays}d
            </span>
          </div>
          <div className="flex items-center justify-between text-xs text-ink/50 dark:text-paper/50 pt-2 border-t border-pine-50 dark:border-pine-800/50">
            <div className="flex items-center gap-2 min-w-0">
              <Avatar src={service.provider?.avatar} name={service.provider?.name} size="sm" />
              <span className="truncate">{service.provider?.name}</span>
            </div>
            <span className="inline-flex items-center gap-1 shrink-0">
              <MapPin className="w-3 h-3" />{service.location?.city || 'Remote'}
            </span>
          </div>
        </div>
      </Link>
    </Card>
  );
};

export default ServiceCard;
