import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Package } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Avatar from '../common/Avatar';
import { formatCurrency } from '../../utils/formatters';
import { useAuth } from '../../context/AuthContext';
import * as favoriteService from '../../services/favoriteService';
import toast from 'react-hot-toast';

const CATEGORY_GRADIENTS = {
  'Electronics':      'from-blue-400/80 to-indigo-600/80',
  'Furniture':        'from-amber-400/80 to-yellow-600/80',
  'Clothing':         'from-pink-400/80 to-rose-600/80',
  'Books':            'from-emerald-400/80 to-green-700/80',
  'Home & Garden':    'from-lime-400/80 to-green-600/80',
  'Sports & Outdoors':'from-cyan-400/80 to-sky-600/80',
  'Toys & Games':     'from-fuchsia-400/80 to-purple-600/80',
  'Vehicles':         'from-slate-400/80 to-gray-600/80',
  'Groceries':        'from-orange-400/80 to-amber-600/80',
  'Other':            'from-pine-400/80 to-pine-700/80',
};
const getGradient = (cat) => CATEGORY_GRADIENTS[cat] || 'from-pine-400/80 to-pine-700/80';

const ProductCard = ({ product, isFavorited: initialFav = false, showStatus = false }) => {
  const { user } = useAuth();
  const [favorited, setFavorited] = useState(initialFav);
  const [busy, setBusy] = useState(false);

  const toggleFav = async (e) => {
    e.preventDefault();
    if (!user) return toast.error('Log in to save favorites');
    setBusy(true);
    try {
      const res = await favoriteService.toggleFavorite('Product', product._id);
      setFavorited(res.data.favorited);
    } catch {
      toast.error('Could not update favorite');
    } finally {
      setBusy(false);
    }
  };

  const hasImage = product.images?.length > 0;

  return (
    <Card className="overflow-hidden group" hover>
      <Link to={`/products/${product._id}`}>
        {/* Thumbnail */}
        <div className={`relative h-44 overflow-hidden ${!hasImage ? `bg-gradient-to-br ${getGradient(product.category)}` : 'bg-pine-50 dark:bg-pine-800/40'}`}>
          {hasImage ? (
            <img
              src={product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2">
              <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                <Package className="w-7 h-7 text-white" />
              </div>
              <span className="text-white/80 text-xs font-medium px-3 text-center leading-tight">
                {product.category}
              </span>
            </div>
          )}

          {showStatus && (
            <div className="absolute top-2 left-2">
              <Badge status={product.status}>{product.status}</Badge>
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
        </div>

        {/* Body */}
        <div className="p-4 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-sm line-clamp-1">{product.title}</h3>
          </div>
          <p className="font-mono text-lg font-bold text-pine-700 dark:text-pine-300">
            {formatCurrency(product.price)}
          </p>
          <div className="flex items-center justify-between text-xs text-ink/50 dark:text-paper/50">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3 h-3" />{product.location?.city || 'Location N/A'}
            </span>
            <Badge status="default">{product.category}</Badge>
          </div>
          {product.seller && (
            <div className="flex items-center gap-2 pt-2 border-t border-pine-50 dark:border-pine-800/50">
              <Avatar src={product.seller.avatar} name={product.seller.name} size="sm" />
              <span className="text-xs text-ink/60 dark:text-paper/60 truncate">{product.seller.name}</span>
            </div>
          )}
        </div>
      </Link>
    </Card>
  );
};

export default ProductCard;
