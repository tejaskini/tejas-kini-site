import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import { collections } from './admin/collections.js';

const ProjectDetail = lazy(() => import('./pages/ProjectDetail.jsx'));
const Blog = lazy(() => import('./pages/Blog.jsx'));
const BlogPost = lazy(() => import('./pages/BlogPost.jsx'));
const AdminLayout = lazy(() => import('./admin/AdminLayout.jsx'));
const Login = lazy(() => import('./admin/Login.jsx'));
const ProfileEditor = lazy(() => import('./admin/ProfileEditor.jsx'));
const CollectionEditor = lazy(() => import('./admin/CollectionEditor.jsx'));
const Messages = lazy(() => import('./admin/Messages.jsx'));

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Suspense fallback={<div role="status" className="mx-auto max-w-6xl px-4 py-20 text-center font-mono text-sm text-slate-500">Loading…</div>}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="projects/:slug" element={<ProjectDetail />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:slug" element={<BlogPost />} />
          </Route>
          <Route path="admin/login" element={<Login />} />
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<ProfileEditor />} />
            {Object.entries(collections).map(([key, cfg]) => (
              <Route key={key} path={key} element={<CollectionEditor key={key} name={key} {...cfg} />} />
            ))}
            <Route path="messages" element={<Messages />} />
          </Route>
          <Route path="*" element={<Layout />}>
            <Route path="*" element={<p className="py-32 text-center text-slate-500">Page not found.</p>} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  </StrictMode>,
);
