export function Header() {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <header style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
      <h1>Header</h1>
      <button
        onClick={handleLogout}
        style={{
          padding: "8px 16px",
          fontSize: "14px",
          cursor: "pointer",
          marginTop: "10px",
        }}
      >
        Çıkış Yap
      </button>
    </header>
  );
}

export function Main() {
  return <main>Main Content</main>;
}

export function Footer() {
  return <footer>Footer</footer>;
}
