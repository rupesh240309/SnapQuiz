
import { supabase } from "./supabase";

async function testConnection() {
  try {
    const { data, error } =
      await supabase.auth.getUser();

    if (error) {
      console.log(
        "Supabase Auth:",
        error.message
      );
      return;
    }

    console.log("Current user:", data.user);
  } catch (error) {
    console.error("Supabase error:", error);
  }
}

testConnection();

