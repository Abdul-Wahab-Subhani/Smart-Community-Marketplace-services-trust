import React, { useState } from 'react';
import toast from 'react-hot-toast';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Textarea from '../common/Textarea';
import Button from '../common/Button';
import * as bookingService from '../../services/bookingService';

const BookingRequestModal = ({ open, onClose, service, onSuccess }) => {
  const [form, setForm] = useState({ preferredDate: '', preferredTime: '', notes: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.preferredDate) errs.preferredDate = 'Please choose a date';
    if (!form.preferredTime) errs.preferredTime = 'Please choose a time';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await bookingService.createBooking({ serviceId: service._id, ...form });
      toast.success('Booking request sent!');
      onSuccess?.();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not send booking request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={`Book "${service?.title}"`}>
      <form onSubmit={submit} className="space-y-4">
        <Input
          label="Preferred date" type="date" min={new Date().toISOString().split('T')[0]}
          value={form.preferredDate} error={errors.preferredDate}
          onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
        />
        <Input
          label="Preferred time" type="time" value={form.preferredTime} error={errors.preferredTime}
          onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
        />
        <Textarea
          label="Notes for the provider (optional)" value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder="Share any details that will help the provider prepare..."
        />
        <Button type="submit" className="w-full" loading={loading}>Send Booking Request</Button>
      </form>
    </Modal>
  );
};

export default BookingRequestModal;
