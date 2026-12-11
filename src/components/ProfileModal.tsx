import React, { useRef, useState } from 'react';
import { Download, Plus, RotateCcw, Upload, User, X, Check } from 'lucide-react';
import { AppStorage, LearnerProfile } from '../types';

interface ProfileModalProps {
  storage: AppStorage;
  activeProfile: LearnerProfile;
  onClose: () => void;
  onSwitchProfile: (profileId: string) => void;
  onCreateProfile: (name: string) => void;
  onResetProfile: () => void;
  onImportProfile: (profile: LearnerProfile) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  storage,
  activeProfile,
  onClose,
  onSwitchProfile,
  onCreateProfile,
  onResetProfile,
  onImportProfile,
}) => {
  const [newName, setNewName] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const profiles = Object.values(storage.profiles).sort((a, b) => a.createdAt - b.createdAt);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onCreateProfile(newName.trim());
    setNewName('');
    setStatusMessage(`Created and switched to "${newName.trim()}".`);
  };

  const handleExport = () => {
    const payload = JSON.stringify(activeProfile, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `georecall-${activeProfile.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Progress exported as JSON.');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as LearnerProfile;
        if (!parsed || typeof parsed.name !== 'string' || typeof parsed.cards !== 'object') {
          setStatusMessage('Invalid progress file format.');
          return;
        }
        onImportProfile(parsed);
        setStatusMessage(`Imported progress for "${parsed.name}".`);
      } catch {
        setStatusMessage('Could not read JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/45 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl border border-stone-200 bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-stone-900">Learner Profiles &amp; Sync</h2>
            <p className="mt-0.5 text-xs text-stone-500">
              Progress is saved privately in each person’s browser. Export/import to move between devices.
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Profile list */}
        <div className="mb-4 space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
            Profiles on this device
          </div>
          {profiles.map((p) => {
            const isActive = p.id === activeProfile.id;
            const studiedCount = Object.keys(p.cards).length;
            return (
              <button
                key={p.id}
                onClick={() => onSwitchProfile(p.id)}
                className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
                  isActive
                    ? 'border-teal-600 bg-teal-50/60 text-teal-950'
                    : 'border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full ${
                      isActive ? 'bg-teal-700 text-white' : 'bg-stone-200 text-stone-600'
                    }`}
                  >
                    <User className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{p.name}</div>
                    <div className="text-xs text-stone-500">
                      {studiedCount} cards studied · {p.dailyStreak} day streak
                    </div>
                  </div>
                </div>
                {isActive && <Check className="h-4 w-4 text-teal-700" />}
              </button>
            );
          })}
        </div>

        {/* Add profile */}
        <form onSubmit={handleCreate} className="mb-5 flex gap-2">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Add another learner (e.g. Alex)…"
            className="flex-1 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-teal-600 focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            disabled={!newName.trim()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-stone-800 disabled:opacity-40"
          >
            <Plus className="h-4 w-4" />
            Add
          </button>
        </form>

        {/* Backup / Restore / Reset */}
        <div className="border-t border-stone-100 pt-4">
          <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-stone-400">
            Backup &amp; Reset ({activeProfile.name})
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 px-3 py-2 text-xs font-medium text-stone-700 transition hover:bg-stone-50"
            >
              <Download className="h-3.5 w-3.5" />
              Export JSON
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 px-3 py-2 text-xs font-medium text-stone-700 transition hover:bg-stone-50"
            >
              <Upload className="h-3.5 w-3.5" />
              Import JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="hidden"
            />
            {!confirmReset ? (
              <button
                onClick={() => setConfirmReset(true)}
                className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-rose-200 px-3 py-2 text-xs font-medium text-rose-700 transition hover:bg-rose-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Progress
              </button>
            ) : (
              <button
                onClick={() => {
                  onResetProfile();
                  setConfirmReset(false);
                  setStatusMessage('Progress reset for this profile.');
                }}
                className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-rose-700"
              >
                Confirm Reset
              </button>
            )}
          </div>
          {statusMessage && (
            <p className="mt-3 rounded-lg bg-teal-50 px-3 py-2 text-xs font-medium text-teal-800">
              {statusMessage}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
