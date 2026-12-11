
import { supabase } from "./supabase";

// Get student profile

export async function getProfile(userId) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  if (error) throw error;

  return data;
}

// Update student profile

export async function updateProfile(userId, profile) {
  const { data, error } = await supabase
    .from("profiles")
    .update({
      full_name: profile.fullName.trim(),
      education: profile.education,
    })
    .eq("id", userId)
    .select()
    .single();

  if (error) throw error;

  return data;
}

// Get student learning settings

export async function getUserSettings(userId) {
  const { data, error } = await supabase
    .from("user_settings")
    .select("*")
    .eq("user_id", userId)
    .single();

  if (error) throw error;

  return data;
}

// Update student learning settings

export async function updateUserSettings(
  userId,
  settings
) {
  const { data, error } = await supabase
    .from("user_settings")
    .update({
      preferred_subject: settings.preferredSubject,
      daily_goal: Number(settings.dailyGoal),
      difficulty: settings.difficulty,
      questions_per_quiz: Number(
        settings.questionsPerQuiz
      ),
      language: settings.language,
      theme: settings.theme,
      reduce_animations: settings.reduceAnimations,
    })
    .eq("user_id", userId)
    .select()
    .single();

  if (error) throw error;

  return data;
}
