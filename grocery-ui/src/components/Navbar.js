function Navbar({ userName, isLoggedIn, onLoginClick, onLogout }) {

  return (
    <div style={styles.navbar}>

      {/* LOGO */}
      <div style={styles.logo}>RythuButta</div>

      {/* ADDRESS */}
      <div>
        <div style={{ fontWeight: "bold" }}>Delivery in 18 minutes</div>
        <div style={{ fontSize: "12px", color: "gray" }}>
          Gajularamaram, Hyderabad
        </div>
      </div>

      {/* SEARCH */}
      <input
        placeholder="Search 'chips'"
        style={styles.search}
      />

      {/* RIGHT SECTION */}
      <div style={styles.right}>

        {/* ❌ NOT LOGGED IN */}
        {!isLoggedIn && (
          <button style={styles.loginBtn} onClick={onLoginClick}>
            Login
          </button>
        )}

        {/* ✅ LOGGED IN */}
        {isLoggedIn && (
          <>
            <span>👤 {userName}</span>

            <button style={styles.logoutBtn} onClick={onLogout}>
              Logout
            </button>
          </>
        )}

      </div>

    </div>
  );
}

export default Navbar;


const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    background: "#fff",
    borderBottom: "1px solid #ddd"
  },

  logo: {
    fontWeight: "bold",
    color: "#0c831f",
    fontSize: "20px"
  },

  search: {
    width: "40%",
    padding: "8px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },

  right: {
    display: "flex",
    gap: "10px",
    alignItems: "center"
  },

  loginBtn: {
    padding: "6px 12px",
    border: "none",
    background: "#0c831f",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer"
  },

  logoutBtn: {
    padding: "6px 12px",
    border: "none",
    background: "red",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer"
  }
};