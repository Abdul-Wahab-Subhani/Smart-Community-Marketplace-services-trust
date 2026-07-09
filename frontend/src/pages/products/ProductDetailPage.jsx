import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapPin, Heart, MessageCircle, Eye, Trash2, Pencil } from 'lucide-react';
import toast from 'react-hot-toast';
import Badge from '../../components/common/Badge';
import Avatar from '../../components/common/Avatar';
import Button from '../../components/common/Button';
import StarRating from '../../components/common/StarRating';
import Spinner from '../../components/common/Spinner';
import { formatCurrency, formatDate } from '../../utils/formatters';
import * as productService from '../../services/productService';
import * as favoriteService from '../../services/favoriteService';
import * as messageService from '../../services/messageService';
import { useAuth } from '../../context/AuthContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [favorited, setFavorited] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    productService.getProduct(id).then((res) => {
      setProduct(res.data.product);
      setFavorited(res.data.isFavorited);
    }).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [id]);

  if (loading) return <Spinner full label="Loading product..." />;
  if (!product) return null;

  const isOwner = user?._id === product.seller?._id;

  const toggleFav = async () => {
    if (!user) return toast.error('Log in to save favorites');
    const res = await favoriteService.toggleFavorite('Product', product._id);
    setFavorited(res.data.favorited);
  };

  const contactSeller = async () => {
    if (!user) return toast.error('Log in to message the seller');
    const res = await messageService.startConversation(product.seller._id, 'Product', product._id);
    navigate('/messages', { state: { conversationId: res.data._id } });
  };

  const handleDelete = async () => {
    if (!confirm('Delete this listing? This cannot be undone.')) return;
    await productService.deleteProduct(product._id);
    toast.success('Listing deleted');
    navigate('/dashboard/products');
  };

  return (
    <div className="container-app py-10 grid md:grid-cols-[1.3fr_1fr] gap-10">
      <div>
        <div className="rounded-2xl overflow-hidden bg-pine-50 dark:bg-pine-800/40 h-96">
          {product.images?.length ? (
            <img src={product.images[activeImage]} alt={product.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-pine-300 font-display text-4xl">{product.title[0]}</div>
          )}
        </div>
        {product.images?.length > 1 && (
          <div className="mt-3 flex gap-2">
            {product.images.map((img, idx) => (
              <button key={idx} onClick={() => setActiveImage(idx)} className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${activeImage === idx ? 'border-pine-600' : 'border-transparent'}`}>
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        <div className="mt-8">
          <h2 className="font-display font-semibold text-lg mb-3">Description</h2>
          <p className="text-sm text-ink/70 dark:text-paper/70 whitespace-pre-wrap">{product.description}</p>
        </div>
      </div>

      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <Badge status="default">{product.category}</Badge>
            <h1 className="mt-3 text-2xl font-display font-bold">{product.title}</h1>
          </div>
          <button onClick={toggleFav} className="p-2.5 rounded-full border border-pine-200 dark:border-pine-700 hover:scale-105 transition-transform">
            <Heart className={`w-5 h-5 ${favorited ? 'fill-clay-500 text-clay-500' : ''}`} />
          </button>
        </div>

        <p className="mt-4 font-mono text-3xl font-bold text-pine-700 dark:text-pine-300">{formatCurrency(product.price)}</p>

        <div className="mt-4 flex flex-wrap gap-4 text-sm text-ink/60 dark:text-paper/60">
          <span className="inline-flex items-center gap-1"><MapPin className="w-4 h-4" />{product.location?.city || 'Location not specified'}</span>
          <span className="inline-flex items-center gap-1"><Eye className="w-4 h-4" />{product.viewsCount} views</span>
          <Badge status="default" className="capitalize">{product.condition?.replace(/-/g, ' ')}</Badge>
        </div>

        <p className="mt-2 text-xs text-ink/40 dark:text-paper/40">Listed {formatDate(product.createdAt)}</p>

        <div className="mt-6 p-4 rounded-2xl border border-pine-100 dark:border-pine-800 flex items-center gap-3">
          <Avatar src={product.seller?.avatar} name={product.seller?.name} size="lg" />
          <div className="flex-1 min-w-0">
            <Link to={`/profile/${product.seller?._id}`} className="font-semibold hover:underline">{product.seller?.name}</Link>
            <StarRating rating={product.seller?.ratingAvg} count={product.seller?.ratingCount} />
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          {isOwner ? (
            <>
              <Button variant="outline" icon={Pencil} onClick={() => navigate(`/dashboard/products/${product._id}/edit`)}>Edit</Button>
              <Button variant="danger" icon={Trash2} onClick={handleDelete}>Delete</Button>
            </>
          ) : (
            <Button icon={MessageCircle} className="flex-1" onClick={contactSeller}>Message Seller</Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
