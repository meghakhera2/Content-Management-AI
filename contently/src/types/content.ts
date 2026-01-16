/**
 * Content Flow Types
 * 
 * These types define the core content object model for Contently.
 * Every piece of content is a "living object" that evolves over time,
 * with all related data (variants, analytics, AI insights, sales) attached directly.
 */

// Supported social media platforms
export type Platform = 
  | 'tiktok'
  | 'instagram'
  | 'youtube_shorts'
  | 'twitter'
  | 'linkedin'
  | 'facebook'
  | 'threads'
  | 'bluesky'
  | 'pinterest';

// Content status in the flow
export type ContentStatus = 
  | 'draft'           // Initial upload, not yet processed
  | 'processing'      // AI is processing (transcription, analysis)
  | 'ready'           // AI variants generated, ready for review
  | 'scheduled'       // Scheduled for publishing
  | 'publishing'      // Currently being published
  | 'published'       // Successfully published to platforms
  | 'failed'          // Publishing failed
  | 'archived';       // Archived by user

// Media types supported
export type MediaType = 'video' | 'image' | 'audio' | 'carousel';

// Individual media file
export interface MediaFile {
  id: string;
  type: MediaType;
  url: string;
  thumbnailUrl?: string;
  duration?: number;      // For video/audio in seconds
  width?: number;
  height?: number;
  fileSize: number;
  mimeType: string;
  createdAt: Date;
}

// AI-generated transcription
export interface Transcription {
  id: string;
  text: string;
  segments: TranscriptionSegment[];
  language: string;
  confidence: number;
  createdAt: Date;
}

export interface TranscriptionSegment {
  start: number;      // Start time in seconds
  end: number;        // End time in seconds
  text: string;
  confidence: number;
}

// Platform-specific content variant
export interface ContentVariant {
  id: string;
  platform: Platform;
  caption: string;
  hashtags: string[];
  hooks: string[];         // Alternative hooks for A/B testing
  mediaUrl?: string;       // Platform-specific media (resized, cropped)
  status: 'draft' | 'approved' | 'scheduled' | 'published';
  scheduledAt?: Date;
  publishedAt?: Date;
  publishedUrl?: string;   // URL to the published post
}

// AI-generated insights and suggestions
export interface AIInsight {
  id: string;
  type: 'performance' | 'improvement' | 'follow_up' | 'hook' | 'trend';
  title: string;
  description: string;    // Plain language explanation
  confidence: number;
  actionable: boolean;
  suggestedAction?: string;
  createdAt: Date;
}

// Analytics data attached to content
export interface ContentAnalytics {
  platform: Platform;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  engagementRate: number;
  reachCount: number;
  impressions: number;
  watchTime?: number;     // For video content
  completionRate?: number;
  lastUpdatedAt: Date;
}

// Shopify sales attribution
export interface SalesAttribution {
  productId: string;
  productName: string;
  revenue: number;
  conversions: number;
  clicks: number;
  conversionRate: number;
  attributionPeriod: Date;  // Period this attribution covers
}

// Team collaboration
export interface ContentCollaborator {
  userId: string;
  name: string;
  email: string;
  avatarUrl?: string;
  role: 'owner' | 'editor' | 'viewer';
  addedAt: Date;
}

// Content comment/note
export interface ContentComment {
  id: string;
  userId: string;
  userName: string;
  userAvatarUrl?: string;
  text: string;
  timestamp?: number;     // Optional timestamp reference in media
  createdAt: Date;
  updatedAt?: Date;
}

/**
 * The Core Content Object
 * 
 * This is the central entity in Contently. All features extend from this object.
 * Content flows through states, accumulates data, and evolves over time.
 */
export interface Content {
  id: string;
  userId: string;
  
  // Core content data
  title: string;
  description?: string;
  media: MediaFile[];
  mediaType: MediaType;
  
  // Status and flow
  status: ContentStatus;
  createdAt: Date;
  updatedAt: Date;
  
  // AI-processed data
  transcription?: Transcription;
  aiGeneratedAt?: Date;
  
  // Platform variants (one per platform)
  variants: ContentVariant[];
  
  // AI insights attached to this content
  insights: AIInsight[];
  
  // Performance analytics (per platform)
  analytics: ContentAnalytics[];
  
  // Shopify attribution (if connected)
  salesAttribution?: SalesAttribution[];
  
  // Collaboration
  collaborators: ContentCollaborator[];
  comments: ContentComment[];
  
  // Metadata
  tags: string[];
  folder?: string;
  isArchived: boolean;
  
  // Follow-up content references
  derivedFrom?: string;   // ID of parent content if this is a follow-up
  derivedContent?: string[]; // IDs of content created from this
}

/**
 * Content creation input
 */
export interface CreateContentInput {
  title: string;
  description?: string;
  mediaFiles: File[];
  tags?: string[];
  folder?: string;
}

/**
 * Content Flow Filter
 */
export interface ContentFilter {
  status?: ContentStatus[];
  platforms?: Platform[];
  tags?: string[];
  folder?: string;
  dateRange?: {
    start: Date;
    end: Date;
  };
  search?: string;
}

/**
 * Publishing options
 */
export interface PublishOptions {
  contentId: string;
  platforms: Platform[];
  scheduledAt?: Date;      // If not provided, publish immediately
  variantOverrides?: Partial<ContentVariant>[]; // Override generated variants
}
