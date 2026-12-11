
import { useState, useEffect } from "react";

import {
  UserRound,
  BrainCircuit,
  Palette,
  ShieldCheck,
  Settings as SettingsIcon,
  Save,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Lock,
} from "lucide-react";

import { motion } from "motion/react";

import SettingsSection from
  "../../components/dashboard/SettingsSection";

import { subjects } from "../../data/subjects";

import { defaultSettings } from "../../data/defaultSettings";
import { useAuth } from "../../context/AuthContext";

import {
  getProfile,
  updateProfile,
  getUserSettings,
  updateUserSettings,
} from "../../services/profileService";
const tabs = [
  { id: "profile", label: "Profile", icon: UserRound },
  { id: "learning", label: "Learning", icon: BrainCircuit },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "security", label: "Security", icon: ShieldCheck },
];

const inputClass = `w-full rounded-xl border
border-border bg-background px-4 py-3
text-sm outline-none focus:border-primary
transition-colors`;

function Field({ label, children }) {
  return (
    <label className="block space-y-2">

      <span className="text-sm font-medium">
        {label}
      </span>

      {children}

    </label>
  );
}


export default function Settings() {
  const { user } = useAuth();
  const userId = user?.id;

  const [activeTab, setActiveTab] = useState("profile");

  const [settings, setSettings] = useState({
    ...defaultSettings,
  });

  const [savedSettings, setSavedSettings] = useState({
    ...defaultSettings,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Fetch real database records

  useEffect(() => {
    if (!userId) return;

    let cancelled = false;

    async function fetchSettings() {
      setLoading(true);
      setLoadFailed(false);
      setError("");

      try {
        const [profile, preferences] = await Promise.all([
          getProfile(userId),
          getUserSettings(userId),
        ]);

        const data = {
          fullName: profile.full_name ?? "",
          education: profile.education ?? "",
          preferredSubject:
            preferences.preferred_subject ?? "",
          dailyGoal: preferences.daily_goal ?? 20,
          difficulty: preferences.difficulty ?? "Medium",
          questionsPerQuiz:
            preferences.questions_per_quiz ?? 10,
          language: preferences.language ?? "English",
          theme: preferences.theme ?? "dark",
          reduceAnimations:
            preferences.reduce_animations ?? false,
        };

        if (!cancelled) {
          setSettings(data);
          setSavedSettings({ ...data });
        }
      } catch (err) {
        if (!cancelled) {
          console.error(err);
          setLoadFailed(true);
          setError("Unable to load student settings.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchSettings();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  // Detect unsaved changes

  const hasChanges =
    JSON.stringify(settings) !==
    JSON.stringify(savedSettings);

  // Generate avatar initials

  const initials =
    settings.fullName
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("") || "S";

  // Update form fields

  function updateSetting(key, value) {
    if (saving || loading || loadFailed) return;

    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));

    setMessage("");
    setError("");
  }

  // Save settings to Supabase

  async function handleSave() {
    if (!userId || saving || loading || loadFailed) return;

    setMessage("");
    setError("");

    const fullName = settings.fullName.trim();

    if (fullName.length < 2 || fullName.length > 80) {
      setError("Name must contain 2–80 characters.");
      return;
    }

    setSaving(true);

    try {
      const updated = {
        ...settings,
        fullName,
      };

      await updateProfile(userId, updated);

      await updateUserSettings(userId, updated);

      setSettings(updated);
      setSavedSettings({ ...updated });

      setMessage("Settings saved successfully.");
    } catch (err) {
      console.error(err);
      setError(
        "Unable to save all settings. Some changes may have been saved. Please retry."
      );
    } finally {
      setSaving(false);
    }
  }

  // Restore default preferences in the form

  function handleReset() {
    if (saving || loading || loadFailed) return;

    const confirmed = window.confirm(
      "Restore default preferences?"
    );

    if (!confirmed) return;

    setSettings({
      ...defaultSettings,
      fullName: settings.fullName,
      education: settings.education,
    });

    setMessage("Defaults restored. Click Save Changes.");
    setError("");
  }

  if (loading || !userId) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-primary">
          Loading student settings...
        </p>
      </div>
    );
  }

  if (loadFailed) {
    return (
      <div className="p-6 space-y-4">
        <p className="text-red-400">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="bg-primary text-background px-4 py-2 rounded-xl"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <section className="max-w-5xl mx-auto space-y-8">

      {/* Page Header */}

      <div>

        <div className="flex items-center gap-2
        text-primary text-xs font-semibold
        tracking-widest">

          <SettingsIcon size={18} />

          YOUR WORKSPACE

        </div>

        <h1 className="mt-4 text-3xl md:text-4xl
        font-heading font-bold">

          Settings

        </h1>

        <p className="mt-3 text-muted">

          Manage your profile and learning experience.

        </p>

        <p className="mt-2 text-xs text-muted">

          Development preview · Local preferences

        </p>

      </div>

      {/* Settings Navigation */}

      <div className="flex flex-wrap gap-2
      rounded-2xl border border-border
      bg-surface p-2">

        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (

            <button
              key={tab.id}
              type="button"
              aria-pressed={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center
              justify-center gap-2 rounded-xl
              px-4 py-3 text-sm flex-1
              transition-colors
              ${
                activeTab === tab.id
                  ? "bg-primary/10 text-primary"
                  : "text-muted hover:text-foreground"
              }`}
            >

              <Icon size={19} />

              {tab.label}

            </button>

          );
        })}

      </div>

      {/* Profile Settings */}

      {activeTab === "profile" && (

        <SettingsSection
          title="Personal Information"
          description="Customize your local student profile."
          icon={UserRound}
        >

          <div className="flex items-center gap-5">

            <div className="w-20 h-20 rounded-full
            bg-primary/10 text-primary
            flex items-center justify-center
            text-3xl font-heading font-bold">

              {initials}

            </div>

            <div>

              <h3 className="text-lg font-semibold">

                {settings.fullName || "Student"}

              </h3>

              <p className="mt-1 text-sm text-muted">
                SnapQuiz Student
              </p>

            </div>

          </div>

          <Field label="Display Name">

            <input
              type="text"
              value={settings.fullName}
              maxLength={80}
              onChange={(e) =>
                updateSetting("fullName", e.target.value)
              }
              placeholder="Enter your name"
              className={inputClass}
            />

          </Field>

          <Field label="Education Level">

            <select
              value={settings.education}
              onChange={(e) =>
                updateSetting("education", e.target.value)
              }
              className={inputClass}
            >

              <option>School</option>
              <option>Engineering</option>
              <option>Undergraduate</option>
              <option>Postgraduate</option>
              <option>Other</option>

            </select>

          </Field>

          <Field label="Preferred Subject">

            <select
              value={settings.preferredSubject}
              onChange={(e) =>
                updateSetting(
                  "preferredSubject",
                  e.target.value
                )
              }
              className={inputClass}
            >

              {subjects.map((subject) => (

                <option key={subject} value={subject}>
                  {subject}
                </option>

              ))}

            </select>

          </Field>

        </SettingsSection>

      )}

      {/* Learning Preferences */}

      {activeTab === "learning" && (

        <SettingsSection
          title="Learning Preferences"
          description="Configure your preferred study experience."
          icon={BrainCircuit}
        >

          <div className="space-y-4">

            <div className="flex items-center
            justify-between gap-4">

              <div>

                <label
                  htmlFor="daily-goal"
                  className="font-semibold"
                >
                  Daily Question Goal
                </label>

                <p className="mt-2 text-xs text-muted">
                  Your preferred daily practice target.
                </p>

              </div>

              <span className="text-3xl
              font-heading font-bold text-primary">

                {settings.dailyGoal}

              </span>

            </div>

            <input
              id="daily-goal"
              type="range"
              min={5}
              max={50}
              step={5}
              value={settings.dailyGoal}
              onChange={(e) =>
                updateSetting(
                  "dailyGoal",
                  Number(e.target.value)
                )
              }
              className="w-full accent-lime-300"
            />

            <div className="flex justify-between
            text-xs text-muted">

              <span>5 questions</span>
              <span>50 questions</span>

            </div>

          </div>

          <Field label="Default Difficulty">

            <select
              value={settings.difficulty}
              onChange={(e) =>
                updateSetting("difficulty", e.target.value)
              }
              className={inputClass}
            >

              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>

            </select>

          </Field>

          <Field label="Questions Per Quiz">

            <select
              value={settings.questionsPerQuiz}
              onChange={(e) =>
                updateSetting(
                  "questionsPerQuiz",
                  Number(e.target.value)
                )
              }
              className={inputClass}
            >

              {[5, 10, 15, 20, 30].map((count) => (

                <option key={count} value={count}>
                  {count} Questions
                </option>

              ))}

            </select>

          </Field>

          <Field label="Preferred Quiz Language">

            <select
              value={settings.language}
              onChange={(e) =>
                updateSetting("language", e.target.value)
              }
              className={inputClass}
            >

              <option>English</option>
              <option>Hindi</option>
              <option>Hinglish</option>

            </select>

          </Field>

          <p className="text-xs text-muted">

            These preferences will be connected to
            quiz generation in a later phase.

          </p>

        </SettingsSection>

      )}

      {/* Appearance Settings */}

      {activeTab === "appearance" && (

        <SettingsSection
          title="Appearance"
          description="Customize your visual experience."
          icon={Palette}
        >

          <div className="space-y-4">

            <h3 className="font-semibold">
              Interface Theme
            </h3>

            <div className="grid grid-cols-2 gap-4">

              {["dark", "light"].map((theme) => (

                <button
                  key={theme}
                  type="button"
                  aria-pressed={settings.theme === theme}
                  onClick={() =>
                    updateSetting("theme", theme)
                  }
                  className={`rounded-2xl border p-4
                  text-left transition-colors
                  ${
                    settings.theme === theme
                      ? "border-primary"
                      : "border-border"
                  }`}
                >

                  <div className={`h-24 rounded-xl
                  p-3 space-y-3
                  ${
                    theme === "dark"
                      ? "bg-zinc-950"
                      : "bg-zinc-100"
                  }`}>

                    <div className="w-1/2 h-3
                    rounded bg-lime-400" />

                    <div className={`h-5 rounded
                    ${
                      theme === "dark"
                        ? "bg-zinc-800"
                        : "bg-zinc-300"
                    }`} />

                    <div className={`h-5 rounded
                    ${
                      theme === "dark"
                        ? "bg-zinc-800"
                        : "bg-zinc-300"
                    }`} />

                  </div>

                  <div className="mt-4 flex
                  items-center justify-between">

                    <span className="capitalize text-sm">
                      {theme}
                    </span>

                    {settings.theme === theme && (

                      <CheckCircle2
                        size={18}
                        className="text-primary"
                      />

                    )}

                  </div>

                </button>

              ))}

            </div>

            <p className="text-xs text-muted">

              Theme selection is saved as a preference.
              Global theme switching is not connected yet.

            </p>

          </div>

          <div className="flex items-center
          justify-between gap-4 border-t
          border-border pt-6">

            <div>

              <h3 className="font-semibold">
                Reduce Animations
              </h3>

              <p className="mt-2 text-xs text-muted">
                Prefer a simpler visual experience.
              </p>

            </div>

            <button
              type="button"
              role="switch"
              aria-label="Reduce animations"
              aria-checked={settings.reduceAnimations}
              onClick={() =>
                updateSetting(
                  "reduceAnimations",
                  !settings.reduceAnimations
                )
              }
              className={`w-12 h-7 rounded-full
              p-1 shrink-0 transition-colors
              ${
                settings.reduceAnimations
                  ? "bg-primary"
                  : "bg-zinc-700"
              }`}
            >

              <motion.div
                animate={{
                  x: settings.reduceAnimations ? 20 : 0,
                }}
                transition={{
                  duration: settings.reduceAnimations
                    ? 0
                    : 0.2,
                }}
                className="w-5 h-5 rounded-full bg-white"
              />

            </button>

          </div>

          <p className="text-xs text-muted">

            Global animation preferences will be
            connected during application integration.

          </p>

        </SettingsSection>

      )}

      {/* Security Settings */}

      {activeTab === "security" && (

        <SettingsSection
          title="Account & Security"
          description="Manage account security."
          icon={ShieldCheck}
        >

          <div className="rounded-xl border
          border-border bg-background p-6
          space-y-4">

            <Lock size={30} className="text-primary" />

            <h3 className="font-semibold">
              Account Management
            </h3>

            <p className="text-sm text-muted
            leading-relaxed">

              Authentication, password management,
              email verification and account deletion
              will become available after Supabase
              integration.

            </p>

            <button
              type="button"
              disabled
              className="rounded-xl border
              border-border px-5 py-3 text-sm
              opacity-40 cursor-not-allowed"
            >

              Change Password

            </button>

          </div>

        </SettingsSection>

      )}

      {/* Feedback Messages */}

      {message && (

        <div
          role="status"
          className="flex items-center gap-3
          rounded-xl border border-primary/20
          bg-primary/5 p-4 text-primary"
        >

          <CheckCircle2 size={20} />

          <p className="text-sm">{message}</p>

        </div>

      )}

      {error && (

        <div
          role="alert"
          className="flex items-center gap-3
          rounded-xl border border-red-400/20
          bg-red-400/10 p-4 text-red-400"
        >

          <AlertCircle size={20} />

          <p className="text-sm">{error}</p>

        </div>

      )}

      {/* Save and Reset */}

      <div className="flex flex-wrap
      items-center justify-between gap-4">

        <button
          type="button"
          onClick={handleReset}
          className="flex items-center gap-2
          rounded-xl border border-border
          px-5 py-3 text-sm text-muted
          hover:text-foreground"
        >

          <RotateCcw size={18} />

          Reset Defaults

        </button>

        <button
          type="button"
          disabled={!hasChanges || saving || loading || loadFailed}
          onClick={handleSave}
          className="flex items-center gap-2
          rounded-xl bg-primary text-background
          px-6 py-3 font-semibold
          disabled:opacity-40
          disabled:cursor-not-allowed"
        >

          <Save size={18} />

          {saving ? "Saving..." : "Save Changes"}

        </button>

      </div>

      {hasChanges && (

        <p className="text-xs text-amber-400 text-right">
          You have unsaved changes.
        </p>

      )}

    </section>
  );
}
