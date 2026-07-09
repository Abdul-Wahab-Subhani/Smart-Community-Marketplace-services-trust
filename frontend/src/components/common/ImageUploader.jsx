import React, { useRef } from 'react';
import { ImagePlus, X } from 'lucide-react';

// Lets the user pick multiple images and preview them before submitting the
// surrounding form (used for product & service listing images).
const ImageUploader = ({ files, setFiles, existing = [], onRemoveExisting, max = 6 }) => {
  const inputRef = useRef();

  const handlePick = (e) => {
    const picked = Array.from(e.target.files || []);
    const room = max - existing.length - files.length;
    setFiles((prev) => [...prev, ...picked.slice(0, Math.max(0, room))]);
    e.target.value = '';
  };

  const removeNew = (idx) => setFiles((prev) => prev.filter((_, i) => i !== idx));

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {existing.map((url, idx) => (
          <div key={`existing-${idx}`} className="relative w-24 h-24 rounded-xl overflow-hidden border border-pine-200 dark:border-pine-700">
            <img src={url} alt="" className="w-full h-full object-cover" />
            {onRemoveExisting && (
              <button type="button" onClick={() => onRemoveExisting(idx)} className="absolute top-1 right-1 bg-ink/60 rounded-full p-0.5">
                <X className="w-3 h-3 text-white" />
              </button>
            )}
          </div>
        ))}
        {files.map((file, idx) => (
          <div key={`new-${idx}`} className="relative w-24 h-24 rounded-xl overflow-hidden border border-pine-200 dark:border-pine-700">
            <img src={URL.createObjectURL(file)} alt="" className="w-full h-full object-cover" />
            <button type="button" onClick={() => removeNew(idx)} className="absolute top-1 right-1 bg-ink/60 rounded-full p-0.5">
              <X className="w-3 h-3 text-white" />
            </button>
          </div>
        ))}
        {existing.length + files.length < max && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="w-24 h-24 rounded-xl border-2 border-dashed border-pine-300 dark:border-pine-600 flex flex-col items-center justify-center text-pine-500 hover:bg-pine-50 dark:hover:bg-pine-800/40"
          >
            <ImagePlus className="w-5 h-5" />
            <span className="text-[11px] mt-1">Add</span>
          </button>
        )}
      </div>
      <input ref={inputRef} type="file" accept="image/*" multiple hidden onChange={handlePick} />
      <p className="text-xs text-ink/40 dark:text-paper/40 mt-2">Up to {max} images, JPG/PNG/WebP, 5MB each.</p>
    </div>
  );
};

export default ImageUploader;
