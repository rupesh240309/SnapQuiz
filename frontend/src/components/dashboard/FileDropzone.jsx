
import { useRef, useState } from "react";
import { CloudUpload } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export default function FileDropzone({
  onFileSelect,
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const reduceMotion = useReducedMotion();

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);

    const files = event.dataTransfer.files;

    if (files.length > 0) {
      onFileSelect(files[0]);
    }
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0];

    if (file) {
      onFileSelect(file);
    }

    event.target.value = "";
  }

  return (
    <motion.div
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}

      onDragLeave={(event) => {
        if (!event.currentTarget.contains(
          event.relatedTarget
        )) {
          setIsDragging(false);
        }
      }}

      onDrop={handleDrop}

      animate={{
        scale: isDragging && !reduceMotion
          ? 1.01
          : 1,
      }}

      className={`rounded-3xl border-2
      border-dashed p-8 md:p-14
      text-center transition-colors
      ${
        isDragging
          ? "border-primary bg-primary/10"
          : "border-border bg-surface/50 hover:border-primary/50"
      }`}
    >

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,application/pdf"
        onChange={handleFileChange}
        className="hidden"
      />

      <motion.div
        animate={
          reduceMotion
            ? {}
            : { y: [0, -8, 0] }
        }

        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}

        className="mx-auto w-20 h-20
        rounded-2xl bg-primary/10
        text-primary flex items-center
        justify-center mb-6"
      >

        <CloudUpload size={42} />

      </motion.div>

      <h2 className="text-2xl
      font-heading font-bold">

        {isDragging
          ? "Drop your PDF here"
          : "Drag & drop your PDF here"}

      </h2>

      <p className="mt-3 text-muted text-sm">
        Or browse files from your device
      </p>

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="mt-6 rounded-xl
        bg-primary text-background
        px-7 py-3 font-semibold
        hover:bg-lime-300 transition-colors"
      >
        Browse Files
      </button>

      <p className="mt-5 text-xs text-muted">
        PDF files only · Maximum 20 MB
      </p>

    </motion.div>
  );
}
