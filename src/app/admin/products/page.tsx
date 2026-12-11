'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Plus, Edit, Trash2, Eye, Sparkles, Check, X, Search } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [collections, setCollections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any | null>(null);
  const { showToast } = useToast();

  // Form State
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [price, setPrice] = useState('');
  const [purity, setPurity] = useState('925 Sterling Silver');
  const [metal, setMetal] = useState('Sterling Silver with Platinum Rhodium Plating');
  const [weight, setWeight] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [collectionId, setCollectionId] = useState('');
  const [description, setDescription] = useState('');
  const [isAvailable, setIsAvailable] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);
  const [isNewArrival, setIsNewArrival] = useState(false);
  const [imageUrl, setImageUrl] = useState('');

  const loadData = async () => {
    try {
      const [prodRes, metaRes] = await Promise.all([
        fetch('/api/admin/products'),
        fetch('/api/admin/categories'),
      ]);
      const prodData = await prodRes.json();
      const metaData = await metaRes.json();
      setProducts(prodData.products || []);
      setCategories(metaData.categories || []);
      setCollections(metaData.collections || []);
      if (metaData.categories?.length > 0 && !categoryId) {
        setCategoryId(metaData.categories[0].id);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openNewModal = () => {
    setEditingProduct(null);
    setName('');
    setSlug('');
    setPrice('');
    setPurity('925 Sterling Silver');
    setMetal('Sterling Silver with Platinum Rhodium Plating');
    setWeight('');
    setDescription('');
    setIsAvailable(true);
    setIsFeatured(false);
    setIsNewArrival(false);
    setImageUrl('/images/products/sapphire-silver-suite.jpg');
    setModalOpen(true);
  };

  const openEditModal = (p: any) => {
    setEditingProduct(p);
    setName(p.name);
    setSlug(p.slug);
    setPrice(p.price ? String(p.price) : '');
    setPurity(p.purity || '925 Sterling Silver');
    setMetal(p.metal || '');
    setWeight(p.weight ? String(p.weight) : '');
    setCategoryId(p.categoryId);
    setCollectionId(p.collectionId || '');
    setDescription(p.description);
    setIsAvailable(p.isAvailable);
    setIsFeatured(p.isFeatured);
    setIsNewArrival(p.isNewArrival);
    setImageUrl(p.images[0]?.url || '/images/brand/swan-collection.jpg');
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name,
      slug: slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      price: price ? parseFloat(price) : null,
      purity,
      metal,
      weight: weight ? parseFloat(weight) : null,
      categoryId,
      collectionId: collectionId || null,
      description,
      isAvailable,
      isFeatured,
      isNewArrival,
      images: [imageUrl],
    };

    try {
      const url = editingProduct
        ? `/api/admin/products/${editingProduct.id}`
        : '/api/admin/products';
      const method = editingProduct ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        showToast(editingProduct ? 'Product updated' : 'New product created');
        setModalOpen(false);
        loadData();
      } else {
        showToast('Operation failed', 'error');
      }
    } catch (e) {
      showToast('Error saving product', 'error');
    }
  };

  const handleDelete = async (id: string, prodName: string) => {
    if (!confirm(`Are you sure you want to delete "${prodName}"?`)) return;
    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: 'DELETE' });
      if (res.ok) {
        showToast(`Deleted ${prodName}`);
        loadData();
      }
    } catch (e) {
      showToast('Delete failed', 'error');
    }
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.purity?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Page Title & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-silver-300">
        <div>
          <span className="text-[11px] uppercase tracking-[0.2em] text-silver-600 block">
            Inventory & Catalogue
          </span>
          <h1 className="font-serif text-3xl text-navy-950 font-normal">
            Product Management
          </h1>
        </div>
        <button
          onClick={openNewModal}
          className="bg-[#041638] hover:bg-[#082567] text-white text-xs uppercase tracking-widest px-6 py-3.5 transition-colors font-medium flex items-center gap-2 shadow"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Jewel</span>
        </button>
      </div>

      {/* Search Filter */}
      <div className="bg-white p-4 border border-silver-300 flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products by title or purity..."
            className="w-full bg-silver-50 border border-silver-300 px-4 py-2 pl-9 text-xs focus:outline-none focus:border-navy-900"
          />
          <Search className="w-4 h-4 text-silver-400 absolute left-3 top-2.5" />
        </div>
        <span className="text-xs text-silver-600 font-light">
          Showing {filteredProducts.length} items
        </span>
      </div>

      {/* Products Table */}
      <div className="bg-white border border-silver-300 overflow-x-auto shadow-sm">
        <table className="w-full text-left text-xs text-charcoal">
          <thead className="bg-[#041638] text-white text-[11px] uppercase tracking-wider font-light">
            <tr>
              <th className="py-3 px-4">Piece</th>
              <th className="py-3 px-4">Category</th>
              <th className="py-3 px-4">Purity & Finish</th>
              <th className="py-3 px-4">Price</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-silver-200">
            {filteredProducts.map((p) => (
              <tr key={p.id} className="hover:bg-silver-50/70 transition-colors">
                <td className="py-3 px-4 flex items-center gap-3">
                  <div className="relative w-12 h-12 bg-silver-100 shrink-0 border border-silver-200 overflow-hidden">
                    <Image
                      src={p.images[0]?.url || '/images/brand/swan-collection.jpg'}
                      alt={p.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <span className="font-serif text-sm text-navy-950 font-normal block">
                      {p.name}
                    </span>
                    <span className="text-[10px] text-silver-500 font-mono">
                      SKU: {p.sku || 'N/A'}
                    </span>
                  </div>
                </td>
                <td className="py-3 px-4 text-silver-600">{p.category?.name}</td>
                <td className="py-3 px-4">
                  <span className="bg-silver-100 border border-silver-300 text-[#041638] px-2 py-0.5 text-[10px]">
                    {p.purity || '925 Silver'}
                  </span>
                </td>
                <td className="py-3 px-4 font-sans font-medium text-navy-950">
                  {p.price ? `₹${p.price.toLocaleString('en-IN')}` : 'Private Inquiry'}
                </td>
                <td className="py-3 px-4">
                  <span
                    className={`inline-block text-[10px] uppercase tracking-wider px-2 py-0.5 font-medium ${
                      p.isAvailable
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {p.isAvailable ? 'In Boutique' : 'Archived'}
                  </span>
                </td>
                <td className="py-3 px-4 text-right space-x-2">
                  <button
                    onClick={() => openEditModal(p)}
                    className="p-1.5 text-navy-900 hover:text-navy-600"
                    title="Edit jewel"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(p.id, p.name)}
                    className="p-1.5 text-red-600 hover:text-red-800"
                    title="Delete jewel"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#041638]/85 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          />

          <div className="relative w-full max-w-2xl bg-white p-6 sm:p-8 z-10 border border-silver-300 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-silver-200">
              <h3 className="font-serif text-2xl text-navy-950">
                {editingProduct ? 'Edit Fine Jewel' : 'Add New Fine Jewel'}
              </h3>
              <button onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5 text-charcoal hover:text-red-500" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                    Jewel Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Royal Swan Plume Suite"
                    className="w-full bg-silver-50 border border-silver-300 px-3 py-2 text-xs focus:outline-none focus:border-navy-900"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                    Price (INR)
                  </label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="e.g. 24500"
                    className="w-full bg-silver-50 border border-silver-300 px-3 py-2 text-xs focus:outline-none focus:border-navy-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                    Category *
                  </label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full bg-silver-50 border border-silver-300 px-3 py-2 text-xs focus:outline-none focus:border-navy-900"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                    Collection (Optional)
                  </label>
                  <select
                    value={collectionId}
                    onChange={(e) => setCollectionId(e.target.value)}
                    className="w-full bg-silver-50 border border-silver-300 px-3 py-2 text-xs focus:outline-none focus:border-navy-900"
                  >
                    <option value="">None / Standalone</option>
                    {collections.map((col) => (
                      <option key={col.id} value={col.id}>
                        {col.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                    Noble Purity
                  </label>
                  <input
                    type="text"
                    value={purity}
                    onChange={(e) => setPurity(e.target.value)}
                    className="w-full bg-silver-50 border border-silver-300 px-3 py-2 text-xs focus:outline-none focus:border-navy-900"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                    Silver Weight (g)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="e.g. 22.4"
                    className="w-full bg-silver-50 border border-silver-300 px-3 py-2 text-xs focus:outline-none focus:border-navy-900"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                    Metal Finish
                  </label>
                  <input
                    type="text"
                    value={metal}
                    onChange={(e) => setMetal(e.target.value)}
                    className="w-full bg-silver-50 border border-silver-300 px-3 py-2 text-xs focus:outline-none focus:border-navy-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                  Product Image URL
                </label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="/images/products/sapphire-silver-suite.jpg"
                  className="w-full bg-silver-50 border border-silver-300 px-3 py-2 text-xs focus:outline-none focus:border-navy-900"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                  Editorial Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the craftsmanship and design..."
                  className="w-full bg-silver-50 border border-silver-300 px-3 py-2 text-xs focus:outline-none focus:border-navy-900"
                />
              </div>

              <div className="flex flex-wrap gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs text-charcoal cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isAvailable}
                    onChange={(e) => setIsAvailable(e.target.checked)}
                  />
                  <span>Available for Inquiry / Purchase</span>
                </label>

                <label className="flex items-center gap-2 text-xs text-charcoal cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                  />
                  <span>Feature on Homepage</span>
                </label>

                <label className="flex items-center gap-2 text-xs text-charcoal cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isNewArrival}
                    onChange={(e) => setIsNewArrival(e.target.checked)}
                  />
                  <span>New Arrival Badge</span>
                </label>
              </div>

              <div className="pt-4 border-t border-silver-200 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="border border-silver-300 px-5 py-2.5 text-xs uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#041638] hover:bg-[#082567] text-white px-6 py-2.5 text-xs uppercase tracking-wider shadow"
                >
                  {editingProduct ? 'Save Modifications' : 'Publish Jewel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
