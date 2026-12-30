import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuthStore } from '../store/useAuthstore.js';
import axiosInstance from '../lib/axios.js';

const empty = { title: '', slug: '', excerpt: '', category: 'Tech', tags: '', coverImage: '', coverImageAlt: '', seoTitle: '', seoDescription: '', markdown: '', scheduledAt: '', author: '' };
const slugify = value => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const toLocalDateTime = value => { const date = new Date(value); return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16); };

function MarkdownPreview({ value }) {
  const html = value.split('\n').map(line => {
    const escaped = line.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
    if (/^###\s/.test(line)) return `<h3>${escaped.slice(4)}</h3>`;
    if (/^##\s/.test(line)) return `<h2>${escaped.slice(3)}</h2>`;
    if (/^#\s/.test(line)) return `<h1>${escaped.slice(2)}</h1>`;
    return escaped ? `<p>${escaped}</p>` : '';
  }).join('');
  return <div className="ui-prose" dangerouslySetInnerHTML={{ __html: html }} />;
}

export default function AdminBlog() {
  const { authUser, isCheckingAuth } = useAuthStore();
  useEffect(() => { document.title = 'Blog administration | Insight Study'; document.querySelector('meta[name="robots"]')?.setAttribute('content', 'noindex, nofollow'); return () => document.querySelector('meta[name="robots"]')?.setAttribute('content', 'index, follow, max-image-preview:large'); }, []);
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState('');
  const [form, setForm] = useState({ ...empty, author: authUser?.fullname || '' });
  const [editing, setEditing] = useState('');
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState(false);
  const [imageBusy, setImageBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const load = useCallback(async () => {
    try { const [postsResponse, categoriesResponse] = await Promise.all([axiosInstance.get('/blog/admin'), axiosInstance.get('/blog/categories')]); setPosts(postsResponse.data.posts || []); setCategories(categoriesResponse.data.categories || []); }
    catch (error) { toast.error(error.response?.data?.message || 'Unable to load posts'); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { if (authUser?.role === 'admin') load(); else if (!isCheckingAuth) setLoading(false); }, [authUser, isCheckingAuth, load]);
  const set = (key, value) => setForm(current => ({ ...current, [key]: value }));
  const addCategory = async () => {
    const name = newCategory.trim();
    if (!name) return;
    try {
      const { data } = await axiosInstance.post('/blog/admin/categories', { name });
      setCategories(current => [...current, data.category]);
      set('category', data.category.name);
      setNewCategory('');
      toast.success('Category added');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not add category');
    }
  };
  const edit = post => {
    setEditing(post._id);
    setForm({ ...empty, ...post, tags: (post.tags || []).join(', '), scheduledAt: post.scheduledAt ? toLocalDateTime(post.scheduledAt) : '' });
    setPreview(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const save = async event => {
    event.preventDefault(); setBusy(true);
    const payload = { ...form, author: form.author.trim() || authUser?.fullname || '', tags: form.tags.split(',').map(tag => tag.trim()).filter(Boolean), scheduledAt: form.scheduledAt ? new Date(form.scheduledAt).toISOString() : null };
    try {
      const { data } = editing ? await axiosInstance.put(`/blog/admin/${editing}`, payload) : await axiosInstance.post('/blog/admin', payload);
      toast.success('Draft saved'); setEditing(data.post._id); await load();
    } catch (error) { toast.error(error.response?.data?.message || 'Could not save post'); }
    finally { setBusy(false); }
  };
  const upload = async event => {
    const file = event.target.files?.[0]; if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 2 * 1024 * 1024) { toast.error('Choose JPG, PNG or WebP up to 2 MB'); return; }
    const body = new FormData(); body.append('image', file); setImageBusy(true);
    try { const { data } = await axiosInstance.post('/blog/admin/upload', body, { headers: { 'Content-Type': 'multipart/form-data' } }); set('coverImage', data.url); toast.success('Image uploaded'); }
    catch (error) { toast.error(error.response?.data?.message || 'Image upload failed'); }
    finally { setImageBusy(false); event.target.value = ''; }
  };
  const action = async (post, endpoint, method = 'post') => {
    try {
      if (method === 'delete' && !window.confirm(`Delete “${post.title}”? This cannot be undone.`)) return;
      await axiosInstance({ method, url: `/blog/admin/${post._id}${endpoint}` });
      toast.success(endpoint === '' ? 'Post deleted' : 'Post updated'); await load();
    } catch (error) { toast.error(error.response?.data?.message || 'Action failed'); }
  };
  if (isCheckingAuth || loading) return <div className="ui-page">Loading admin workspace…</div>;
  if (authUser?.role !== 'admin') return <div className="ui-page"><div className="ui-card max-w-xl"><h1>Admin access required</h1><p className="mt-2 text-muted">Sign in with an administrator account to manage blog posts.</p><Link className="ui-btn ui-btn-primary mt-4" to="/login">Sign in</Link></div></div>;
  return <div className="ui-page">
    <header className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-widest text-primary">Content studio</p><h1>Blog administration</h1><p className="mt-2 text-muted">Create, review and publish Insight Study articles.</p></div><Link to="/blog" className="ui-btn ui-btn-secondary">View public blog</Link></header>
    <form onSubmit={save} className="ui-card mb-8 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3"><h2>{editing ? 'Edit article' : 'New article'}</h2><div className="flex gap-2"><button type="button" className="ui-btn ui-btn-secondary" onClick={() => setPreview(value => !value)}>{preview ? 'Edit' : 'Preview'}</button><button className="ui-btn ui-btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save draft'}</button></div></div>
      {preview ? <MarkdownPreview value={form.markdown} /> : <>
        <label className="block text-sm font-semibold">Author<input className="ui-input mt-1" required maxLength="100" value={form.author} placeholder={authUser?.fullname || "Author name"} onChange={event => set("author", event.target.value)} /></label>
        <label className="block text-sm font-semibold">Title<input className="ui-input mt-1" required maxLength="180" value={form.title} onChange={event => { set('title', event.target.value); if (!editing || form.slug === slugify(form.title)) set('slug', slugify(event.target.value)); }} /></label>
        <label className="block text-sm font-semibold">Slug<input className="ui-input mt-1" required value={form.slug} onChange={event => set('slug', slugify(event.target.value))} /></label>
        <label className="block text-sm font-semibold">Excerpt<textarea className="ui-input mt-1" rows="2" maxLength="320" required value={form.excerpt} onChange={event => set('excerpt', event.target.value)} /></label>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block text-sm font-semibold">Category<select className="ui-input mt-1" value={form.category} onChange={event => set('category', event.target.value)}>{categories.map(item => <option key={item.slug} value={item.name}>{item.name}</option>)}</select></label>
          <div className="flex items-end gap-2"><label className="block min-w-0 flex-1 text-sm font-semibold">Add category<input className="ui-input mt-1" maxLength="80" value={newCategory} onChange={event => setNewCategory(event.target.value)} placeholder="New category name" /></label><button type="button" className="ui-btn ui-btn-secondary" onClick={addCategory}>Add</button></div>
          <label className="block text-sm font-semibold">Tags (comma separated)<input className="ui-input mt-1" value={form.tags} onChange={event => set('tags', event.target.value)} /></label>
        </div>
        <label className="block text-sm font-semibold">Cover image<input className="ui-input mt-1" type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} />{imageBusy && <span className="text-muted">Uploading…</span>}</label>
        <label className="block text-sm font-semibold">Cover image URL<input className="ui-input mt-1" value={form.coverImage} onChange={event => set('coverImage', event.target.value)} placeholder="https://..." /></label>
        <label className="block text-sm font-semibold">Cover image alt text<input className="ui-input mt-1" maxLength="180" required={Boolean(form.coverImage)} value={form.coverImageAlt} onChange={event => set('coverImageAlt', event.target.value)} /></label>
        <label className="block text-sm font-semibold">SEO title<input className="ui-input mt-1" maxLength="180" value={form.seoTitle} onChange={event => set('seoTitle', event.target.value)} /></label>
        <label className="block text-sm font-semibold">SEO description<textarea className="ui-input mt-1" rows="2" maxLength="320" value={form.seoDescription} onChange={event => set('seoDescription', event.target.value)} /></label>
        <label className="block text-sm font-semibold">Schedule publish time (optional)<input className="ui-input mt-1" type="datetime-local" value={form.scheduledAt} onChange={event => set('scheduledAt', event.target.value)} /></label>
        <label className="block text-sm font-semibold">Article (Markdown)<textarea className="ui-input mt-1 min-h-80 font-mono text-sm" required value={form.markdown} onChange={event => set('markdown', event.target.value)} placeholder="# Start writing…&#10;&#10;Use **bold**, headings, lists and fenced code blocks." /></label>
      </>}
    </form>
    <section><h2 className="mb-4">All posts ({posts.length})</h2>
      {posts.length === 0 ? <div className="ui-card text-muted">No posts yet. Create your first article above.</div> : <div className="space-y-3">{posts.map(post => <article key={post._id} className="ui-card flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><span className="ui-badge">{post.category}</span><span className="ui-badge">{post.status}</span></div><h3 className="mt-2 break-words">{post.title}</h3><p className="text-sm text-muted">/{post.slug} · Updated {new Date(post.updatedAt).toLocaleDateString()}{post.scheduledAt ? ` · Scheduled ${new Date(post.scheduledAt).toLocaleString()}` : ''}</p></div><div className="flex flex-wrap gap-2"><button className="ui-btn ui-btn-secondary" onClick={() => edit(post)}>Edit</button>{post.status === 'published' ? <button className="ui-btn ui-btn-secondary" onClick={() => action(post, '/unpublish')}>Unpublish</button> : <button className="ui-btn ui-btn-primary" onClick={() => action(post, '/publish')}>{post.scheduledAt && new Date(post.scheduledAt) > new Date() ? 'Schedule' : 'Publish'}</button>}<button className="ui-btn ui-btn-secondary" onClick={() => action(post, '', 'delete')}>Delete</button></div></article>)}</div>}
    </section>
  </div>;
}
