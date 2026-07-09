import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Avatar from '../common/Avatar';
import { formatCurrency, formatDate } from '../../utils/formatters';

const BookingCard = ({ booking, perspective = 'buyer' }) => {
  const otherParty = perspective === 'buyer' ? booking.provider : booking.buyer;
  return (
    <Card className="p-4 flex flex-col sm:flex-row gap-4" hover={false}>
      <div className="w-full sm:w-24 h-24 rounded-xl bg-pine-50 dark:bg-pine-800/40 overflow-hidden shrink-0">
        {booking.service?.images?.[0] ? (
          <img src={booking.service.images[0]} alt="" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-pine-300 font-display">{booking.service?.title?.[0]}</div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-sm">{booking.service?.title}</h3>
          <Badge status={booking.status}>{booking.status}</Badge>
        </div>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink/60 dark:text-paper/60">
          <span className="inline-flex items-center gap-1"><Calendar className="w-3 h-3" />{formatDate(booking.preferredDate)}</span>
          <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" />{booking.preferredTime}</span>
          <span className="font-mono font-semibold text-pine-700 dark:text-pine-300">{formatCurrency(booking.priceAtBooking)}</span>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar src={otherParty?.avatar} name={otherParty?.name} size="sm" />
            <span className="text-xs text-ink/60 dark:text-paper/60">{perspective === 'buyer' ? 'Provider' : 'Client'}: {otherParty?.name}</span>
          </div>
          <Link to={`/bookings/${booking._id}`} className="text-xs font-semibold text-pine-600 dark:text-pine-300 hover:underline">View details</Link>
        </div>
      </div>
    </Card>
  );
};

export default BookingCard;
