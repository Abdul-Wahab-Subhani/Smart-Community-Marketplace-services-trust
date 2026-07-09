import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import Input from '../../components/common/Input';
import Textarea from '../../components/common/Textarea';
import Select from '../../components/common/Select';
import Button from '../../components/common/Button';
import ImageUploader from '../../components/common/ImageUploader';
import Spinner from '../../components/common/Spinner';
import { SERVICE_CATEGORIES } from '../../constants/categories';
import * as serviceService from '../../services/serviceService';

const priceTypeOptions = [{ value: 'fixed', label: 'Fixed price' }, { value: 'hourly', label: 'Hourly rate' }];
const availabilityOptions = [{ value: 'available', label: 'Available' }, { value: 'busy', label: 'Busy' }, { value: 'unavailable', label: 'Unavailable' }];

const ServiceFormPage = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', description: '', price: '', priceType: 'fixed', category: '',
    deliveryTimeDays: '', availability: 'available', city: '', country: '',
  });
  const [existingImages, setExistingImages] = useState([]);
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    serviceService.getService(id).then((res) => {
      const s = res.data.service;
      setForm({
        title: s.title, description: s.description, price: s.price, priceType: s.priceType, category: s.category,
        deliveryTimeDays: s.deliveryTimeDays, availability: s.availability, city: s.location?.city || '', country: s.location?.country || '',
      });
      setExistingImages(s.portfolioImages || []);
    }).finally(() => setLoading(false));
  }, [id]);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.price || Number(form.price) < 0) errs.price = 'Enter a valid price';
    if (!form.category) errs.category = 'Please select a category';
    if (form.deliveryTimeDays === '' || Number(form.deliveryTimeDays) < 0) errs.deliveryTimeDays = 'Enter delivery time in days';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const formData = new FormData();
    Object.entries({
      title: form.title, description: form.description, price: form.price, priceType: form.priceType,
      category: form.category, deliveryTimeDays: form.deliveryTimeDays, availability: form.availability,
    }).forEach(([k, v]) => formData.append(k, v));
    formData.append('location[city]', form.city);
    formData.append('location[country]', form.country);
    files.forEach((f) => formData.append('portfolioImages', f));

    try {
      if (isEdit) {
        await serviceService.updateService(id, formData);
        toast.success('Service updated and resubmitted for approval');
      } else {
        await serviceService.createService(formData);
        toast.success('Service created! Pending admin approval.');
      }
      navigate('/dashboard/services');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save service');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Spinner full label="Loading service..." />;

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-display font-bold mb-6">{isEdit ? 'Edit Service Listing' : 'Create Service Listing'}</h1>
      <form onSubmit={submit} className="space-y-5">
        <Input label="Title" value={form.title} error={errors.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Modern Logo & Brand Identity Design" />
        <Textarea label="Description" rows={5} value={form.description} error={errors.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Describe what's included, your process, and experience..." />
        <div className="grid grid-cols-2 gap-4">
          <Input label="Price (USD)" type="number" min="0" value={form.price} error={errors.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="0" />
          <Select label="Price type" value={form.priceType} onChange={(e) => setForm({ ...form, priceType: e.target.value })} options={priceTypeOptions} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Select label="Category" value={form.category} error={errors.category} onChange={(e) => setForm({ ...form, category: e.target.value })} options={SERVICE_CATEGORIES} />
          <Input label="Delivery time (days)" type="number" min="0" value={form.deliveryTimeDays} error={errors.deliveryTimeDays} onChange={(e) => setForm({ ...form, deliveryTimeDays: e.target.value })} placeholder="e.g. 3" />
        </div>
        <Select label="Availability" value={form.availability} onChange={(e) => setForm({ ...form, availability: e.target.value })} options={availabilityOptions} />
        <div className="grid grid-cols-2 gap-4">
          <Input label="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="e.g. San Francisco" />
          <Input label="Country" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} placeholder="e.g. USA" />
        </div>
        <div>
          <span className="block mb-1.5 text-sm font-medium">Portfolio images</span>
          <ImageUploader files={files} setFiles={setFiles} existing={existingImages} onRemoveExisting={(idx) => setExistingImages((prev) => prev.filter((_, i) => i !== idx))} />
        </div>
        <Button type="submit" loading={submitting} className="w-full">{isEdit ? 'Save Changes' : 'Create Service'}</Button>
      </form>
    </div>
  );
};

export default ServiceFormPage;
