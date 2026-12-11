
import { useState } from "react";

import {
  CloudUpload,
  AlertCircle,
  FileText,
  BrainCircuit,
  ListChecks,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import FileDropzone from "../../components/dashboard/FileDropzone";
import SelectedFile from "../../components/dashboard/SelectedFile";

import { subjects } from "../../data/subjects";
import { uploadNote } from "../../services/notesService";



const MAX_FILE_SIZE = 20 * 1024 * 1024;

const processingSteps = [
  {
    title: "PDF Extraction",
    description: "Extract text from your study notes.",
    icon: FileText,
  },
  {
    title: "AI Analysis",
    description: "Identify important concepts and topics.",
    icon: BrainCircuit,
  },
  {
    title: "Quiz Generation",
    description: "Generate questions from your notes.",
    icon: ListChecks,
  },
];

const inputClass = `w-full rounded-xl
border border-border bg-background
px-4 py-3 text-sm text-foreground
outline-none focus:border-primary
transition-colors`;

export default function UploadNotes() {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  function handleFileSelect(selectedFile) {
    if (uploading) return;


    setError("");
    setSuccess("");

    if (
      !selectedFile.name.toLowerCase().endsWith(".pdf") ||
      (selectedFile.type &&
        selectedFile.type !== "application/pdf")
    ) {
      setError("Please select a valid PDF file.");
      return;
    }

    if (selectedFile.size === 0) {
      setError("The selected file is empty.");
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("PDF file size must not exceed 20 MB.");
      return;
    }

    setFile(selectedFile);

    setTitle(
      selectedFile.name.replace(/\.pdf$/i, "")
    );
  }

  function handleRemoveFile() {
    setFile(null);
    setTitle("");
    setError("");
    setSuccess("");
  }

  async function handleSubmit(event) {
  event.preventDefault();

  if (uploading) return;

  setError("");
  setSuccess("");

  if (!file) {
    setError("Please select a PDF file.");
    return;
  }

  if (!title.trim()) {
    setError("Please enter a document title.");
    return;
  }

  if (!subject) {
    setError("Please select a subject.");
    return;
  }

  try {
    setUploading(true);
    setProgress(0);

    const result = await uploadNote(
      {
        file,
        title: title.trim(),
        subject,
        description: description.trim(),
      },
      setProgress
    );

    if (!result.success) {
      throw new Error("Upload failed");
    }

    setProgress(100);
    setSuccess("PDF uploaded successfully!");

    setFile(null);
    setTitle("");
    setSubject("");
    setDescription("");

  } catch (err) {
    const detail = err.response?.data?.detail;

    setError(
      typeof detail === "string"
        ? detail
        : "Unable to upload PDF. Please try again."
    );

  } finally {
    setUploading(false);
  }
}

  return (
    <section className="max-w-5xl
    mx-auto space-y-8">

      {/* Page Header */}

      <div>

        <div className="flex items-center
        gap-2 text-primary text-xs
        font-semibold tracking-widest">

          <CloudUpload size={18} />

          AI-POWERED NOTES

        </div>

        <h1 className="mt-4 text-3xl
        md:text-4xl font-heading font-bold">

          Upload Notes

        </h1>

        <p className="mt-3 text-muted">
          Transform your study materials
          into AI-powered quizzes.
        </p>

      </div>

      {/* File Selection */}

      <FileDropzone
        onFileSelect={handleFileSelect}
      />

      <SelectedFile
        file={file}
        onRemove={handleRemoveFile}
      />

      {/* Error Message */}

      {error && (
        <div
          role="alert"
          className="flex items-center gap-3
          rounded-xl border border-red-500/20
          bg-red-500/10 p-4 text-red-400"
        >

          <AlertCircle size={20} />

          <p className="text-sm">{error}</p>

        </div>
      )}

      {/* Document Information */}

      <form
        onSubmit={handleSubmit}
        onChange={() => setSuccess("")}
        className="rounded-2xl border
        border-border bg-surface
        p-6 md:p-8 space-y-6"
      >

        <h2 className="text-xl
        font-heading font-bold">

          Document Information

        </h2>

        <div>

          <label
            htmlFor="document-title"
            className="block text-sm
            font-medium mb-2"
          >
            Document Title
          </label>

          <input
            id="document-title"
            type="text"
            value={title}
            disabled={uploading}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter document title"
            maxLength={150}
            required
            className={inputClass}
          />

        </div>

        <div>

          <label
            htmlFor="subject"
            className="block text-sm
            font-medium mb-2"
          >
            Subject
          </label>

          <select
            id="subject"
            value={subject}
            disabled={uploading}
            onChange={(e) => setSubject(e.target.value)}
            required
            className={inputClass}
          >

            <option value="">
              Select a subject
            </option>

            {subjects.map((item) => (

              <option key={item} value={item}>
                {item}
              </option>

            ))}

          </select>

        </div>

        <div>

          <label
            htmlFor="description"
            className="block text-sm
            font-medium mb-2"
          >
            Description (Optional)
          </label>

          <textarea
            id="description"
            rows={4}
            value={description}
            disabled={uploading}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add a short description..."
            maxLength={500}
            className={`${inputClass} resize-y`}
          />

          <p className="mt-2 text-xs
          text-muted text-right">

            {description.length}/500

          </p>

        </div>

        {uploading && (
  <div className="space-y-3">

    <div className="flex items-center justify-between">
      <span className="text-sm text-muted">
        {progress === 100
          ? "Saving PDF and document details..."
          : "Uploading your PDF..."}
      </span>

      <span className="text-sm font-medium text-primary">
        {progress}%
      </span>
    </div>

    <div className="h-2 w-full overflow-hidden rounded-full bg-surface">
      <div
        className="h-full rounded-full bg-primary transition-all duration-300"
        style={{ width: `${progress}%` }}
        role="progressbar"
        aria-label="PDF upload progress"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
      />
    </div>

  </div>
)}

        <button
          type="submit"
          disabled={!file || uploading}
          className="flex w-full items-center justify-center
          gap-2 rounded-xl bg-primary px-6 py-4
          font-semibold text-black transition-all
          hover:bg-primary/90 disabled:cursor-not-allowed
          disabled:opacity-50"
        >
          {uploading ? "Uploading PDF..." : "Upload PDF"}
        </button>

        <p className="text-xs text-muted text-center">
          Development preview — files are not sent
          to a server yet.
        </p>

      </form>

      {/* Success Message */}

      {success && (

        <div
          role="status"
          className="flex items-start gap-3
          rounded-xl border border-primary/20
          bg-primary/5 p-5 text-primary"
        >

          <CheckCircle2
            size={22}
            className="shrink-0"
          />

          <p className="text-sm">
            {success}
          </p>

        </div>

      )}

      {/* Processing Workflow */}

      <div className="grid grid-cols-1
      md:grid-cols-3 gap-5">

        {processingSteps.map((step) => {
          const Icon = step.icon;

          return (

            <article
              key={step.title}
              className="rounded-2xl
              border border-border
              bg-surface p-6"
            >

              <div className="w-12 h-12
              rounded-xl bg-primary/10
              text-primary flex items-center
              justify-center mb-4">

                <Icon size={25} />

              </div>

              <h3 className="font-heading
              font-semibold">

                {step.title}

              </h3>

              <p className="mt-2 text-sm
              text-muted">

                {step.description}

              </p>

            </article>

          );
        })}

      </div>

    </section>
  );
}
