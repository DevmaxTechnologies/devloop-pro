
const supabase = window.devloopSupabase;

// REGISTER USER
async function registerUser(name, email, password) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: name
      },
      emailRedirectTo: new URL(
        "./login.html",
        window.location.href
      ).href
    }
  });

  if (error) throw error;

  return data;
}

// LOGIN USER
async function loginUser(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) throw error;

  return data;
}

// LOGOUT USER
async function logoutUser() {
  const { error } = await supabase.auth.signOut();

  if (error) throw error;

  window.location.href = "./login.html";
}

// CHECK CURRENT SESSION
async function checkSession() {
  const { data, error } = await supabase.auth.getSession();

  if (error) throw error;

  return data.session;
}

// AVAILABLE GLOBALLY
window.devloopAuth = {
  registerUser,
  loginUser,
  logoutUser,
  checkSession
};
