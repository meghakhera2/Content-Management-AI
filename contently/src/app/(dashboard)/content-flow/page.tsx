'use client';

import { useState } from 'react';
import {
  Plus,
  Upload,
  Filter,
  Grid3X3,
  List,
  MoreHorizontal,
  Play,
  Clock,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Eye,
  Heart,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import type { Content, ContentStatus, Platform } from '@/types';

// Mock data for demonstration
const mockContent: Partial<Content>[] = [
  {
    id: '1',
    title: 'How I built my business in 30 days',
    status: 'published',
    mediaType: 'video',
    createdAt: new Date('2024-01-15'),
    variants: [
      { id: 'v1', platform: 'tiktok', caption: '', hashtags: [], hooks: [], status: 'published' },
      { id: 'v2', platform: 'instagram', caption: '', hashtags: [], hooks: [], status: 'published' },
      { id: 'v3', platform: 'youtube_shorts', caption: '', hashtags: [], hooks: [], status: 'published' },
    ],
    analytics: [
      { platform: 'tiktok', views: 125000, likes: 8500, comments: 342, shares: 1200, saves: 890, engagementRate: 8.5, reachCount: 145000, impressions: 200000, lastUpdatedAt: new Date() },
    ],
    insights: [
      { id: 'i1', type: 'performance', title: 'High engagement', description: 'This content performed 3x better than average', confidence: 0.9, actionable: true, createdAt: new Date() },
    ],
    tags: ['business', 'startup'],
  },
  {
    id: '2',
    title: 'Morning routine for productivity',
    status: 'scheduled',
    mediaType: 'video',
    createdAt: new Date('2024-01-14'),
    variants: [
      { id: 'v4', platform: 'tiktok', caption: '', hashtags: [], hooks: [], status: 'scheduled', scheduledAt: new Date('2024-01-20T09:00:00') },
      { id: 'v5', platform: 'instagram', caption: '', hashtags: [], hooks: [], status: 'scheduled', scheduledAt: new Date('2024-01-20T10:00:00') },
    ],
    tags: ['productivity', 'routine'],
  },
  {
    id: '3',
    title: 'Product launch announcement',
    status: 'ready',
    mediaType: 'video',
    createdAt: new Date('2024-01-13'),
    variants: [
      { id: 'v6', platform: 'tiktok', caption: '', hashtags: [], hooks: [], status: 'draft' },
      { id: 'v7', platform: 'instagram', caption: '', hashtags: [], hooks: [], status: 'draft' },
    ],
    insights: [
      { id: 'i2', type: 'hook', title: 'Suggested hooks', description: 'AI generated 3 hook options based on trending content', confidence: 0.85, actionable: true, createdAt: new Date() },
    ],
    tags: ['product', 'launch'],
  },
  {
    id: '4',
    title: 'Behind the scenes office tour',
    status: 'processing',
    mediaType: 'video',
    createdAt: new Date('2024-01-12'),
    variants: [],
    tags: ['bts', 'office'],
  },
  {
    id: '5',
    title: 'Customer testimonial compilation',
    status: 'draft',
    mediaType: 'video',
    createdAt: new Date('2024-01-11'),
    variants: [],
    tags: ['testimonial', 'social-proof'],
  },
];

const statusConfig: Record<ContentStatus, { label: string; color: string; icon: React.ReactNode }> = {
  draft: { label: 'Draft', color: 'bg-gray-100 text-gray-600', icon: <div className="w-2 h-2 rounded-full bg-gray-400" /> },
  processing: { label: 'Processing', color: 'bg-blue-100 text-blue-600', icon: <Clock className="w-3 h-3 animate-spin" /> },
  ready: { label: 'Ready', color: 'bg-amber-100 text-amber-600', icon: <Sparkles className="w-3 h-3" /> },
  scheduled: { label: 'Scheduled', color: 'bg-purple-100 text-purple-600', icon: <Calendar className="w-3 h-3" /> },
  publishing: { label: 'Publishing', color: 'bg-blue-100 text-blue-600', icon: <Clock className="w-3 h-3 animate-spin" /> },
  published: { label: 'Published', color: 'bg-green-100 text-green-600', icon: <CheckCircle2 className="w-3 h-3" /> },
  failed: { label: 'Failed', color: 'bg-red-100 text-red-600', icon: <AlertCircle className="w-3 h-3" /> },
  archived: { label: 'Archived', color: 'bg-gray-100 text-gray-500', icon: <div className="w-2 h-2 rounded-full bg-gray-300" /> },
};

const platformIcons: Record<Platform, string> = {
  tiktok: '🎵',
  instagram: '📸',
  youtube_shorts: '▶️',
  twitter: '🐦',
  linkedin: '💼',
  facebook: '📘',
  threads: '🧵',
  bluesky: '🦋',
  pinterest: '📌',
};

function StatusBadge({ status }: { status: ContentStatus }) {
  const config = statusConfig[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.color}`}>
      {config.icon}
      {config.label}
    </span>
  );
}

function ContentCard({ content }: { content: Partial<Content> }) {
  const totalViews = content.analytics?.reduce((acc, a) => acc + a.views, 0) || 0;
  const totalLikes = content.analytics?.reduce((acc, a) => acc + a.likes, 0) || 0;
  const totalComments = content.analytics?.reduce((acc, a) => acc + a.comments, 0) || 0;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow group">
      {/* Thumbnail */}
      <div className="relative aspect-video bg-gradient-to-br from-gray-100 to-gray-200">
        <div className="absolute inset-0 flex items-center justify-center">
          <Play className="w-12 h-12 text-gray-400" />
        </div>
        {content.mediaType === 'video' && (
          <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/70 text-white text-xs rounded">
            0:45
          </div>
        )}
        {/* Platform badges */}
        <div className="absolute top-2 left-2 flex gap-1">
          {content.variants?.map((v) => (
            <span
              key={v.id}
              className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-xs shadow"
            >
              {platformIcons[v.platform]}
            </span>
          ))}
        </div>
        {/* AI insights indicator */}
        {content.insights && content.insights.length > 0 && (
          <div className="absolute top-2 right-2">
            <span className="flex items-center gap-1 px-2 py-1 bg-amber-400 text-amber-900 text-xs font-medium rounded-full">
              <Sparkles className="w-3 h-3" />
              {content.insights.length} insight{content.insights.length > 1 ? 's' : ''}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 flex-1">
            {content.title}
          </h3>
          <button className="p-1 text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>

        <StatusBadge status={content.status as ContentStatus} />

        {/* Analytics (if published) */}
        {content.status === 'published' && totalViews > 0 && (
          <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              {totalViews.toLocaleString()}
            </span>
            <span className="flex items-center gap-1">
              <Heart className="w-3.5 h-3.5" />
              {totalLikes.toLocaleString()}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="w-3.5 h-3.5" />
              {totalComments.toLocaleString()}
            </span>
          </div>
        )}

        {/* Scheduled time (if scheduled) */}
        {content.status === 'scheduled' && content.variants?.[0]?.scheduledAt && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <p className="text-xs text-gray-500">
              Scheduled for {new Date(content.variants[0].scheduledAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                hour: 'numeric',
                minute: '2-digit',
              })}
            </p>
          </div>
        )}

        {/* Tags */}
        {content.tags && content.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {content.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4">
      <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mb-6">
        <Upload className="w-10 h-10 text-gray-400" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        No content yet
      </h3>
      <p className="text-gray-500 text-center max-w-md mb-6">
        Upload your first video, image, or audio file to get started. Our AI will help you create captions, hooks, and platform-specific variants.
      </p>
      <button className="btn-primary">
        <Plus className="w-4 h-4" />
        Create your first content
      </button>
    </div>
  );
}

export default function ContentFlowPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [statusFilter, setStatusFilter] = useState<ContentStatus | 'all'>('all');

  const filteredContent = statusFilter === 'all'
    ? mockContent
    : mockContent.filter((c) => c.status === statusFilter);

  return (
    <div className="p-6">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Content Flow</h1>
          <p className="text-gray-500 text-sm mt-1">
            All your content in one place. Create, schedule, and track performance.
          </p>
        </div>
        <button className="btn-primary">
          <Plus className="w-4 h-4" />
          New Content
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              statusFilter === 'all'
                ? 'bg-gray-900 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            All
          </button>
          {(['draft', 'ready', 'scheduled', 'published'] as ContentStatus[]).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors capitalize ${
                statusFilter === status
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">
            <Filter className="w-4 h-4" />
            Filters
          </button>
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 ${viewMode === 'grid' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
            >
              <Grid3X3 className="w-4 h-4 text-gray-600" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 ${viewMode === 'list' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
            >
              <List className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      {filteredContent.length > 0 ? (
        <div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'space-y-4'
          }
        >
          {filteredContent.map((content) => (
            <ContentCard key={content.id} content={content} />
          ))}
        </div>
      ) : (
        <EmptyState />
      )}
    </div>
  );
}
