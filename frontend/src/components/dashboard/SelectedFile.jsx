
import {
  FileText,
  X,
  CheckCircle2,
} from "lucide-react";

import { motion } from "motion/react";

export default function SelectedFile({
  file,
  onRemove,
}) {
  if (!file) return null;

  const fileSize = (
    file.size / (1024 * 1024)
  ).toFixed(2);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}

      className="flex items-center gap-4
      rounded-2xl border border-border
      bg-surface p-4 md:p-5"
    >

      <div className="w-14 h-14 shrink-0
      rounded-xl bg-primary/10
      text-primary flex items-center
      justify-center">

        <FileText size={28} />

      </div>

      <div className="flex-1 min-w-0">

        <h3
          title={file.name}
          className="font-semibold truncate"
        >
          {file.name}
        </h3>

        <p className="mt-1 text-xs text-muted">
          {fileSize} MB · Ready to upload
        </p>

      </div>

      <CheckCircle2
        size={22}
        className="text-primary shrink-0"
      />

      <button
        type="button"
        onClick={onRemove}
        aria-label="Remove selected file"
        className="p-2 rounded-lg text-muted
        hover:text-red-400 hover:bg-red-500/10
        transition-colors"
      >

        <X size={20} />

      </button>

    </motion.div>
  );
}
