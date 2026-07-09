import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapPin, Heart, MessageCircle, Clock, Trash2, Pencil, CalendarPlus } from 'lucide-react';
import toast from 'react-hot-toast';
import Badge from '../../components/common/Badge';
import Avatar from '../../components/common/Avatar';
import Button from '../../components/common/Button';
import StarRating from '../../components/common/StarRating';
import Spinner from '../../components/common/Spinner';
import ReviewList from '../../components/common/ReviewList';
import ReviewForm from '../../components/common/ReviewForm';
import BookingRequestModal from '../../components/booking/BookingRequestModal';
import { formatCurrency, formatDate } from '../../utils/formatters';
import * as serviceService from '../../services/serviceService';
import * as favoriteService from '../../services/favoriteService';
import * as messageService from '../../services/messageService';
import { useAuth } from '../../context/AuthContext';

const ServiceDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [activeImage, setActiveImage] = useState(0);
  const [favorited, setFavorited] = useState(false);
  const [loading, setLoading] = useState(true);
  const [bookingOpen, setBookingOpen] = useState(false);

  const load = () => {
    setLoading(true);
    serviceService.getService(id).then((res) => {
      setService(res.data.service);
      setFavorited(res.data.isFavorited);
      setReviews(res.data.reviews);
    }).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [id]);

  if (loading) return <Spinner full label="Loading service..." />;
  if (!service) return null;

  const isOwner = user?._id === service.provider?._id;

  const toggleFav = async () => {
    if (!user) return toast.error('Log in to save favorites');
    const res = await favoriteService.toggleFavorite('Service', service._id);
    setFavorited(res.data.favorited);
  };

  const contactProvider = async () => {
    if (!user) return toast.error('Log in to message the provider');
    const res = await messageService.startConversation(service.provider._id, 'Service', service._id);
    navigate('/messages', { state: { conversationId: res.data._id } });
  };

  const handleDelete = async () => {
    if (!confirm('Delete this listing? This cannot be undone.')) return;
    await serviceService.deleteService(service._id);
    toast.success('Listing deleted');
    navigate('/dashboard/services');
  };

  return (
    <div className="container-app py-10 grid md:grid-cols-[1.3fr_1fr] gap-10">
      <div>
        <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-pine-100 to-amber-50 dark:from-pine-800/50 dark:to-pine-900/50 h-96">
          {service.portfolioImages?.length ? (
            <img src={service.portfolioImages[activeImage]} alt={service.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-pine-300 font-display text-4xl">{service.title[0]}</div>
          )}
        </div>
        {service.portfolioImages?.length > 1 && (
          <div className="mt-3 flex gap-2">
            {service.portfolioImages.map((img, idx) => (
              <button key={idx} onClick={() => setActiveImage(idx)} className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${activeImage === idx ? 'border-pine-600' : 'border-transparent'}`}>
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        <div className="mt-8">
          <h2 className="font-display font-semibold text-lg mb-3">About this service</h2>
          <p className="text-sm text-ink/70 dark:text-paper/70 whitespace-pre-wrap">{service.description}</p>
        </div>

        <div className="mt-8">
          <h2 className="font-display font-semibold text-lg mb-4">Reviews ({reviews.length})</h2>
          {user && !isOwner && (
            <div className="mb-5">
              <ReviewForm targetType="Service" targetId={service._id} onSubmitted={load} />
            </div>
          )}
          <ReviewList reviews={reviews} />
        </div>
      </div>

      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <Badge status="default">{service.category}</Badge>
            <h1 className="mt-3 text-2xl font-display font-bold">{service.title}</h1>
            <StarRating rating={service.ratingAvg} count={service.ratingCount} />
          </div>
          <button onClick={toggleFav} className="p-2.5 rounded-full border border-pine-200 dark:border-pine-700 hover:scale-105 transition-transform">
            <Heart className={`w-5 h-5 ${favorited ? 'fill-clay-500 text-clay-500' : ''}`} />
          </button>
        </div>

        <p className="mt-4 font-mono text-3xl font-bold text-pine-700 dark:text-pine-300">
          {formatCurrency(service.price)}<span className="text-sm font-body font-normal text-ink/50 dark:text-paper/50">{service.priceType === 'hourly' ? ' / hour' : ' fixed'}</span>
        </p>

        <div className="mt-4 flex flex-wrap gap-4 text-sm text-ink/60 dark:text-paper/60">
          <span className="inline-flex items-center gap-1"><MapPin className="w-4 h-4" />{service.location?.city || 'Remote / Not specified'}</span>
          <span className="inline-flex items-center gap-1"><Clock className="w-4 h-4" />{service.deliveryTimeDays} day delivery</span>
          <Badge status={service.availability === 'available' ? 'active' : 'pending'}>{service.availability}</Badge>
        </div>

        <p className="mt-2 text-xs text-ink/40 dark:text-paper/40">Listed {formatDate(service.createdAt)}</p>

        <div className="mt-6 p-4 rounded-2xl border border-pine-100 dark:border-pine-800 flex items-center gap-3">
          <Avatar src={service.provider?.avatar} name={service.provider?.name} size="lg" />
          <div className="flex-1 min-w-0">
            <Link to={`/profile/${service.provider?._id}`} className="font-semibold hover:underline">{service.provider?.name}</Link>
            <StarRating rating={service.provider?.ratingAvg} count={service.provider?.ratingCount} />
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          {isOwner ? (
            <>
              <Button variant="outline" icon={Pencil} onClick={() => navigate(`/dashboard/services/${service._id}/edit`)}>Edit</Button>
              <Button variant="danger" icon={Trash2} onClick={handleDelete}>Delete</Button>
            </>
          ) : (
            <>
              <Button icon={CalendarPlus} className="flex-1" onClick={() => user ? setBookingOpen(true) : toast.error('Log in to book this service')}>Book Now</Button>
              <Button variant="outline" icon={MessageCircle} onClick={contactProvider}>Message</Button>
            </>
          )}
        </div>
      </div>

      <BookingRequestModal open={bookingOpen} onClose={() => setBookingOpen(false)} service={service} />
    </div>
  );
};

export default ServiceDetailPage;
