(function () {
  console.log("Devloop Auth: Starting...");

  // Get Supabase client when a function is called
  function getClient() {
    if (!window.devloopSupabase) {
      throw new Error(
        "Supabase client is not initialized. Check js/supabase.js."
      );
    }

    return window.devloopSupabase;
  }

  // REGISTER
  async function registerUser(name, email, password) {
    const client = getClient();

    const { data, error } = await client.auth.signUp({
      email: email.trim(),
      password,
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
    const client = getClient();

    const { data, error } = await client.auth.signInWithPassword({
      email: email.trim(),
      password
    });

    if (error) throw error;
    return data;
  }

  // LOGOUT
  async function logoutUser() {
    const client = getClient();

    const { error } = await client.auth.signOut();

    if (error) throw error;

    window.location.href = "./login.html";
  }

  // CHECK SESSION
  async function checkSession() {
    const client = getClient();

    const { data, error } = await client.auth.getSession();

    if (error) throw error;
    return data.session;
  }

  // EXPOSE AUTH FUNCTIONS
  window.devloopAuth = {
    registerUser,
    loginUser,
    logoutUser,
    checkSession
  };

  console.log("Devloop Auth initialized successfully.");

})();
