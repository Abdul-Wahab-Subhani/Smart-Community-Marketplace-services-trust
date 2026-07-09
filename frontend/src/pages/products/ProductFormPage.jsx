import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import Input from '../../components/common/Input';
import Textarea from '../../components/common/Textarea';
import Select from '../../components/common/Select';
import Button from '../../components/common/Button';
import ImageUploader from '../../components/common/ImageUploader';
import Spinner from '../../components/common/Spinner';
import { PRODUCT_CATEGORIES, CONDITIONS } from '../../constants/categories';
import * as productService from '../../services/productService';

const ProductFormPage = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', description: '', price: '', category: '', condition: 'new', city: '', country: '' });
  const [existingImages, setExistingImages] = useState([]);
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    productService.getProduct(id).then((res) => {
      const p = res.data.product;
      setForm({
        title: p.title, description: p.description, price: p.price, category: p.category,
        condition: p.condition, city: p.location?.city || '', country: p.location?.country || '',
      });
      setExistingImages(p.images || []);
    }).finally(() => setLoading(false));
  }, [id]);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.price || Number(form.price) < 0) errs.price = 'Enter a valid price';
    if (!form.category) errs.category = 'Please select a category';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('description', form.description);
    formData.append('price', form.price);
    formData.append('category', form.category);
    formData.append('condition', form.condition);
    formData.append('location[city]', form.city);
    formData.append('location[country]', form.country);
    files.forEach((f) => formData.append('images', f));

    try {
      if (isEdit) {
        await productService.updateProduct(id, formData);
        toast.success('Listing updated and resubmitted for approval');
      } else {
        await productService.createProduct(formData);
        toast.success('Listing created! Pending admin approval.');
      }
      navigate('/dashboard/products');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save listing');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Spinner full label="Loading listing..." />;

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-display font-bold mb-6">{isEdit ? 'Edit Product Listing' : 'Create Product Listing'}</h1>
      <form onSubmit={submit} className="space-y-5">
        <Input label="Title" value={form.title} error={errors.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Mechanical Keyboard" />
        <Textarea label="Description" rows={5} value={form.description} error={errors.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Describe condition, features, and reason for selling..." />
        <div className="grid grid-cols-2 gap-4">
          <Input label="Price (USD)" type="number" min="0" value={form.price} error={errors.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="0" />
          <Select label="Category" value={form.category} error={errors.category} onChange={(e) => setForm({ ...form, category: e.target.value })} options={PRODUCT_CATEGORIES} />
        </div>
        <Select label="Condition" value={form.condition} onChange={(e) => setForm({ ...form, condition: e.target.value })} options={CONDITIONS} />
        <div className="grid grid-cols-2 gap-4">
          <Input label="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="e.g. San Francisco" />
          <Input label="Country" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} placeholder="e.g. USA" />
        </div>
        <div>
          <span className="block mb-1.5 text-sm font-medium">Images</span>
          <ImageUploader files={files} setFiles={setFiles} existing={existingImages} onRemoveExisting={(idx) => setExistingImages((prev) => prev.filter((_, i) => i !== idx))} />
        </div>
        <Button type="submit" loading={submitting} className="w-full">{isEdit ? 'Save Changes' : 'Create Listing'}</Button>
      </form>
    </div>
  );
};

export default ProductFormPage;
