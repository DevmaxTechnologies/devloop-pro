(function () {
  console.log("Devloop Auth: Starting...");

  // Check Supabase connection
  if (!window.devloopSupabase) {
    console.error("Devloop Auth: Supabase client not found.");
    return;
  }

  const client = window.devloopSupabase;

  // REGISTER
  async function registerUser(name, email, password) {
    const { data, error } = await client.auth.signUp({
      email: email.trim(),
      password: password,
      options: {
        data: {
          full_name: name.trim()
        },
        emailRedirectTo:
          window.location.origin +
          window.location.pathname.replace(/[^/]*$/, "") +
          "login.html"
      }
    });

    if (error) throw error;
    return data;
  }

  // LOGIN
  async function loginUser(email, password) {
    const { data, error } = await client.auth.signInWithPassword({
      email: email.trim(),
      password: password
    });

    if (error) throw error;
    return data;
  }

  // LOGOUT
  async function logoutUser() {
    const { error } = await client.auth.signOut();

    if (error) throw error;

    window.location.href = "./login.html";
  }

  // CHECK SESSION
  async function checkSession() {
    const { data, error } = await client.auth.getSession();

    if (error) throw error;
    return data.session;
  }

  // EXPOSE FUNCTIONS
  window.devloopAuth = {
    registerUser,
    loginUser,
    logoutUser,
    checkSession
  };

  console.log("Devloop Auth: Successfully initialized.");
  console.log("Available functions:", Object.keys(window.devloopAuth));

})();
