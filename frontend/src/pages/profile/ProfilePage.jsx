import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { MapPin, Briefcase, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import Avatar from '../../components/common/Avatar';
import StarRating from '../../components/common/StarRating';
import Spinner from '../../components/common/Spinner';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import ReviewList from '../../components/common/ReviewList';
import ProductCard from '../../components/product/ProductCard';
import ServiceCard from '../../components/service/ServiceCard';
import * as userService from '../../services/userService';
import * as messageService from '../../services/messageService';
import { useAuth } from '../../context/AuthContext';

const ProfilePage = () => {
  const { id } = useParams();
  const { user: currentUser } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    userService.getUserProfile(id).then((res) => setData(res.data)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner full label="Loading profile..." />;
  if (!data) return null;

  const { user, activeProducts, activeServices, reviews } = data;
  const isSelf = currentUser?._id === user._id;

  const message = async () => {
    if (!currentUser) return toast.error('Log in to send a message');
    const res = await messageService.startConversation(user._id);
    navigate('/messages', { state: { conversationId: res.data._id } });
  };

  return (
    <div className="container-app py-10">
      <div className="rounded-2xl border border-pine-100 dark:border-pine-800 p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start">
        <Avatar src={user.avatar} name={user.name} size="xl" />
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-display font-bold">{user.name}</h1>
              <StarRating rating={user.ratingAvg} count={user.ratingCount} />
            </div>
            {isSelf ? (
              <Button variant="outline" onClick={() => navigate('/dashboard/profile')}>Edit Profile</Button>
            ) : (
              <Button icon={MessageCircle} onClick={message}>Message</Button>
            )}
          </div>
          {user.bio && <p className="mt-3 text-sm text-ink/70 dark:text-paper/70">{user.bio}</p>}
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-ink/50 dark:text-paper/50">
            {user.location?.city && <span className="inline-flex items-center gap-1"><MapPin className="w-4 h-4" />{user.location.city}, {user.location.country}</span>}
          </div>
          {user.skills?.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {user.skills.map((skill) => <Badge key={skill} status="default">{skill}</Badge>)}
            </div>
          )}
        </div>
      </div>

      {activeServices.length > 0 && (
        <div className="mt-10">
          <h2 className="text-xl font-display font-semibold mb-4 flex items-center gap-2"><Briefcase className="w-5 h-5" /> Active Services</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeServices.map((s) => <ServiceCard key={s._id} service={{ ...s, provider: user }} />)}
          </div>
        </div>
      )}

      {activeProducts.length > 0 && (
        <div className="mt-10">
          <h2 className="text-xl font-display font-semibold mb-4">Active Listings</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeProducts.map((p) => <ProductCard key={p._id} product={{ ...p, seller: user }} />)}
          </div>
        </div>
      )}

      <div className="mt-10">
        <h2 className="text-xl font-display font-semibold mb-4">Reviews</h2>
        <ReviewList reviews={reviews} />
      </div>
    </div>
  );
};

export default ProfilePage;
