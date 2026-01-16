'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import {
  Upload,
  Video,
  Image as ImageIcon,
  Music,
  X,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Check,
  Loader2,
} from 'lucide-react';
import type { Platform } from '@/types';

type UploadStep = 'upload' | 'processing' | 'variants' | 'schedule';

const platforms: { id: Platform; name: string; icon: string }[] = [
  { id: 'tiktok', name: 'TikTok', icon: '🎵' },
  { id: 'instagram', name: 'Instagram', icon: '📸' },
  { id: 'youtube_shorts', name: 'YouTube Shorts', icon: '▶️' },
  { id: 'twitter', name: 'Twitter/X', icon: '🐦' },
  { id: 'linkedin', name: 'LinkedIn', icon: '💼' },
  { id: 'facebook', name: 'Facebook', icon: '📘' },
  { id: 'threads', name: 'Threads', icon: '🧵' },
  { id: 'bluesky', name: 'Bluesky', icon: '🦋' },
  { id: 'pinterest', name: 'Pinterest', icon: '📌' },
];

interface UploadedFile {
  file: File;
  preview: string;
  type: 'video' | 'image' | 'audio';
}

function DropZone({
  onFilesSelected,
}: {
  onFilesSelected: (files: UploadedFile[]) => void;
}) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const files = Array.from(e.dataTransfer.files);
      const uploadedFiles: UploadedFile[] = files.map((file) => ({
        file,
        preview: URL.createObjectURL(file),
        type: file.type.startsWith('video/')
          ? 'video'
          : file.type.startsWith('image/')
          ? 'image'
          : 'audio',
      }));

      onFilesSelected(uploadedFiles);
    },
    [onFilesSelected]
  );

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const uploadedFiles: UploadedFile[] = files.map((file) => ({
        file,
        preview: URL.createObjectURL(file),
        type: file.type.startsWith('video/')
          ? 'video'
          : file.type.startsWith('image/')
          ? 'image'
          : 'audio',
      }));
      onFilesSelected(uploadedFiles);
    }
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`border-2 border-dashed rounded-2xl p-12 text-center transition-colors ${
        isDragging
          ? 'border-primary bg-primary/5'
          : 'border-gray-300 hover:border-gray-400'
      }`}
    >
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
          <Upload className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Drop your content here
        </h3>
        <p className="text-gray-500 mb-4">or click to browse files</p>
        <input
          type="file"
          accept="video/*,image/*,audio/*"
          multiple
          className="hidden"
          id="file-upload"
          onChange={handleFileInput}
        />
        <label
          htmlFor="file-upload"
          className="btn-primary cursor-pointer text-sm"
        >
          Choose files
        </label>
        <div className="flex items-center gap-6 mt-6 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <Video className="w-4 h-4" />
            Videos
          </span>
          <span className="flex items-center gap-1">
            <ImageIcon className="w-4 h-4" />
            Images
          </span>
          <span className="flex items-center gap-1">
            <Music className="w-4 h-4" />
            Audio
          </span>
        </div>
      </div>
    </div>
  );
}

function FilePreview({
  file,
  onRemove,
}: {
  file: UploadedFile;
  onRemove: () => void;
}) {
  return (
    <div className="relative group">
      {file.type === 'video' ? (
        <video
          src={file.preview}
          className="w-full aspect-video object-cover rounded-xl"
        />
      ) : file.type === 'image' ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={file.preview}
          alt="Content preview"
          className="w-full aspect-video object-cover rounded-xl"
        />
      ) : (
        <div className="w-full aspect-video bg-gray-100 rounded-xl flex items-center justify-center">
          <Music className="w-12 h-12 text-gray-400" />
        </div>
      )}
      <button
        onClick={onRemove}
        className="absolute top-2 right-2 p-1.5 bg-black/50 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <X className="w-4 h-4" />
      </button>
      <p className="mt-2 text-sm text-gray-600 truncate">{file.file.name}</p>
    </div>
  );
}

function ProcessingStep() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
        <Sparkles className="w-10 h-10 text-primary animate-pulse" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        AI is analyzing your content
      </h3>
      <p className="text-gray-500 text-center max-w-md mb-8">
        We&apos;re transcribing your video, understanding the content, and generating
        platform-specific captions and hooks.
      </p>
      <div className="space-y-3 w-full max-w-md">
        {[
          { label: 'Transcribing audio', done: true },
          { label: 'Analyzing content', done: true },
          { label: 'Generating captions', done: false, current: true },
          { label: 'Creating platform variants', done: false },
        ].map((step, i) => (
          <div key={i} className="flex items-center gap-3">
            {step.done ? (
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
            ) : step.current ? (
              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                <Loader2 className="w-4 h-4 text-gray-800 animate-spin" />
              </div>
            ) : (
              <div className="w-6 h-6 bg-gray-200 rounded-full" />
            )}
            <span
              className={`text-sm ${
                step.done
                  ? 'text-green-600'
                  : step.current
                  ? 'text-gray-900 font-medium'
                  : 'text-gray-400'
              }`}
            >
              {step.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function VariantsStep({
  selectedPlatforms,
  setSelectedPlatforms,
}: {
  selectedPlatforms: Platform[];
  setSelectedPlatforms: (platforms: Platform[]) => void;
}) {
  const [editingPlatform, setEditingPlatform] = useState<Platform | null>(null);

  const togglePlatform = (platformId: Platform) => {
    if (selectedPlatforms.includes(platformId)) {
      setSelectedPlatforms(selectedPlatforms.filter((p) => p !== platformId));
    } else {
      setSelectedPlatforms([...selectedPlatforms, platformId]);
    }
  };

  // Mock AI-generated captions
  const captions: Record<Platform, string> = {
    tiktok: "POV: You finally figured out how to scale your business 💪 Here's exactly what I did in 30 days... #business #entrepreneur #growth",
    instagram: "From zero to hero in 30 days. 📈\n\nI tried something different this month and the results were INSANE.\n\nHere's what worked:\n\n#businessgrowth #entrepreneurlife #startuptips",
    youtube_shorts: "How I 10x'd my business in just 30 days (no BS, real strategies)",
    twitter: "I built my business from scratch in 30 days.\n\nHere's the playbook 🧵",
    linkedin: "After years of trial and error, I finally cracked the code on rapid business growth.\n\nIn this video, I break down the exact framework I used to build my business in just 30 days.\n\nThe key insight? Focus beats hustle every time.",
    facebook: "Want to know how I built my business in just 30 days? 🚀\n\nWatch this video for the complete breakdown!",
    threads: "30 days. One goal. Built a whole business.\n\nHere's what actually worked 👇",
    bluesky: "New video up: How I built my business in 30 days\n\nSpoiler: It wasn't about working 24/7 🧵",
    pinterest: "Business Building Guide | 30 Day Success Story | Entrepreneur Tips",
  };

  return (
    <div>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Select platforms to publish
        </h3>
        <p className="text-gray-500 text-sm">
          AI has generated optimized captions for each platform. Click to customize.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {platforms.map((platform) => {
          const isSelected = selectedPlatforms.includes(platform.id);
          const isEditing = editingPlatform === platform.id;

          return (
            <div
              key={platform.id}
              className={`border rounded-xl p-4 cursor-pointer transition-all ${
                isSelected
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => togglePlatform(platform.id)}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{platform.icon}</span>
                  <span className="font-medium text-gray-900">
                    {platform.name}
                  </span>
                </div>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                    isSelected
                      ? 'bg-primary border-primary'
                      : 'border-gray-300'
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 text-gray-800" />}
                </div>
              </div>
              {isSelected && (
                <div onClick={(e) => e.stopPropagation()}>
                  {isEditing ? (
                    <textarea
                      defaultValue={captions[platform.id]}
                      className="w-full p-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                      rows={4}
                      onBlur={() => setEditingPlatform(null)}
                      autoFocus
                    />
                  ) : (
                    <p
                      className="text-sm text-gray-600 line-clamp-3 cursor-text hover:bg-gray-50 p-2 -m-2 rounded"
                      onClick={() => setEditingPlatform(platform.id)}
                    >
                      {captions[platform.id]}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ScheduleStep() {
  const [scheduleType, setScheduleType] = useState<'now' | 'later'>('now');

  return (
    <div>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          When do you want to publish?
        </h3>
        <p className="text-gray-500 text-sm">
          Choose to publish immediately or schedule for later.
        </p>
      </div>

      <div className="space-y-4">
        <div
          onClick={() => setScheduleType('now')}
          className={`border rounded-xl p-4 cursor-pointer transition-all ${
            scheduleType === 'now'
              ? 'border-primary bg-primary/5'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                scheduleType === 'now'
                  ? 'bg-primary border-primary'
                  : 'border-gray-300'
              }`}
            >
              {scheduleType === 'now' && (
                <Check className="w-3 h-3 text-gray-800" />
              )}
            </div>
            <div>
              <p className="font-medium text-gray-900">Publish now</p>
              <p className="text-sm text-gray-500">
                Your content will be published immediately to all selected
                platforms.
              </p>
            </div>
          </div>
        </div>

        <div
          onClick={() => setScheduleType('later')}
          className={`border rounded-xl p-4 cursor-pointer transition-all ${
            scheduleType === 'later'
              ? 'border-primary bg-primary/5'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                scheduleType === 'later'
                  ? 'bg-primary border-primary'
                  : 'border-gray-300'
              }`}
            >
              {scheduleType === 'later' && (
                <Check className="w-3 h-3 text-gray-800" />
              )}
            </div>
            <div>
              <p className="font-medium text-gray-900">Schedule for later</p>
              <p className="text-sm text-gray-500">
                Pick a date and time for your content to go live.
              </p>
            </div>
          </div>
        </div>

        {scheduleType === 'later' && (
          <div className="ml-8 mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date
              </label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Time
              </label>
              <input
                type="time"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function NewContentPage() {
  const [step, setStep] = useState<UploadStep>('upload');
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>([
    'tiktok',
    'instagram',
  ]);
  const [title, setTitle] = useState('');

  const handleFilesSelected = (uploadedFiles: UploadedFile[]) => {
    setFiles(uploadedFiles);
    // Auto-generate title from filename
    if (uploadedFiles.length > 0 && !title) {
      const filename = uploadedFiles[0].file.name;
      setTitle(filename.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '));
    }
  };

  const handleNext = () => {
    if (step === 'upload') {
      setStep('processing');
      // Simulate processing
      setTimeout(() => setStep('variants'), 3000);
    } else if (step === 'variants') {
      setStep('schedule');
    }
  };

  const handleBack = () => {
    if (step === 'variants') {
      setStep('upload');
    } else if (step === 'schedule') {
      setStep('variants');
    }
  };

  const canProceed =
    (step === 'upload' && files.length > 0) ||
    (step === 'variants' && selectedPlatforms.length > 0) ||
    step === 'schedule';

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/content-flow"
          className="p-2 hover:bg-gray-100 rounded-lg text-gray-500"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create Content</h1>
          <p className="text-gray-500 text-sm">
            Upload, let AI work its magic, and publish everywhere.
          </p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center gap-2 mb-8">
        {(['upload', 'processing', 'variants', 'schedule'] as UploadStep[]).map(
          (s, i) => {
            const isActive = s === step;
            const isPast =
              ['upload', 'processing', 'variants', 'schedule'].indexOf(step) > i;
            return (
              <div key={s} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    isActive
                      ? 'bg-primary text-gray-900'
                      : isPast
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {isPast ? <Check className="w-4 h-4" /> : i + 1}
                </div>
                {i < 3 && (
                  <div
                    className={`w-12 h-0.5 mx-2 ${
                      isPast ? 'bg-green-500' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            );
          }
        )}
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
        {step === 'upload' && (
          <div className="space-y-6">
            {/* Title Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Give your content a title..."
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>

            {/* File Upload */}
            {files.length === 0 ? (
              <DropZone onFilesSelected={handleFilesSelected} />
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {files.map((file, i) => (
                  <FilePreview
                    key={i}
                    file={file}
                    onRemove={() =>
                      setFiles(files.filter((_, index) => index !== i))
                    }
                  />
                ))}
                <div
                  className="aspect-video border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center cursor-pointer hover:border-gray-400 transition-colors"
                  onClick={() =>
                    document.getElementById('add-more-files')?.click()
                  }
                >
                  <div className="text-center">
                    <Upload className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                    <span className="text-sm text-gray-500">Add more</span>
                  </div>
                  <input
                    type="file"
                    accept="video/*,image/*,audio/*"
                    multiple
                    className="hidden"
                    id="add-more-files"
                    onChange={(e) => {
                      if (e.target.files) {
                        const newFiles: UploadedFile[] = Array.from(e.target.files).map(
                          (file) => ({
                            file,
                            preview: URL.createObjectURL(file),
                            type: file.type.startsWith('video/')
                              ? 'video' as const
                              : file.type.startsWith('image/')
                              ? 'image' as const
                              : 'audio' as const,
                          })
                        );
                        setFiles([...files, ...newFiles]);
                      }
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {step === 'processing' && <ProcessingStep />}

        {step === 'variants' && (
          <VariantsStep
            selectedPlatforms={selectedPlatforms}
            setSelectedPlatforms={setSelectedPlatforms}
          />
        )}

        {step === 'schedule' && <ScheduleStep />}
      </div>

      {/* Footer Actions */}
      {step !== 'processing' && (
        <div className="flex items-center justify-between">
          {step !== 'upload' ? (
            <button
              onClick={handleBack}
              className="btn-secondary"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          ) : (
            <div />
          )}

          <button
            onClick={handleNext}
            disabled={!canProceed}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {step === 'schedule' ? 'Publish' : 'Continue'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
