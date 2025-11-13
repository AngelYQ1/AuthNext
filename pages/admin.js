import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";

export default function AdminPage() {
  const { data: session, status } = useSession();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!session) return;
    if (session.user.role !== "admin") return;
    setLoading(true);
    fetch("/api/admin/users")
      .then((r) => r.json())
      .then((data) => setUsers(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [session]);

  if (status === "loading") {
    return (
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
          * {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          }
        `}</style>
        <div
          style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #dc2626 0%, #7f1d1d 50%, #000000 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <p style={{ color: "white", fontSize: "18px" }}>Cargando...</p>
        </div>
      </>
    );
  }

  if (!session || session.user.role !== "admin") {
    return (
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
          * {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          }
        `}</style>
        <div
          style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #dc2626 0%, #7f1d1d 50%, #000000 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            style={{
              background: "rgba(0, 0, 0, 0.85)",
              backdropFilter: "blur(10px)",
              borderRadius: "16px",
              padding: "40px 48px",
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)",
              maxWidth: "400px",
              textAlign: "center",
            }}
          >
            <h1 style={{ color: "#ffffff", marginBottom: "16px" }}>Acceso Denegado</h1>
            <p style={{ color: "#d1d5db", marginBottom: "24px" }}>Debes ser administrador para acceder a esta página.</p>
            <button
              onClick={() => signOut()}
              style={{
                width: "100%",
                padding: "12px 24px",
                background: "linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.boxShadow = "0 8px 20px rgba(220, 38, 38, 0.4)";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.boxShadow = "none";
                e.target.style.transform = "translateY(0)";
              }}
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </>
    );
  }

  async function changeRole(email, role) {
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, role }),
      });
      if (!res.ok) throw new Error("Error al actualizar rol");
      const updated = await res.json();
      setUsers((prev) => prev.map((u) => (u.email === updated.email ? updated : u)));
    } catch (e) {
      console.error(e);
      alert("No se pudo actualizar el rol");
    }
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        * {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
      `}</style>
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #dc2626 0%, #7f1d1d 50%, #000000 100%)",
          padding: "40px 20px",
          overflow: "auto",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "32px",
            }}
          >
            <div>
              <h1
                style={{
                  fontSize: "36px",
                  fontWeight: "700",
                  color: "#ffffff",
                  margin: "0 0 8px 0",
                  letterSpacing: "-0.8px",
                }}
              >
                Panel de Administración
              </h1>
              <p
                style={{
                  fontSize: "15px",
                  color: "#d1d5db",
                  margin: "0",
                }}
              >
                Gestiona usuarios y roles
              </p>
            </div>
            <button
              onClick={() => signOut()}
              style={{
                padding: "10px 20px",
                background: "linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.3s ease",
                fontSize: "14px",
              }}
              onMouseEnter={(e) => {
                e.target.style.boxShadow = "0 8px 20px rgba(220, 38, 38, 0.4)";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.boxShadow = "none";
                e.target.style.transform = "translateY(0)";
              }}
            >
              Cerrar Sesión
            </button>
          </div>

          {/* Table Container */}
          <div
            style={{
              background: "rgba(0, 0, 0, 0.85)",
              backdropFilter: "blur(10px)",
              borderRadius: "16px",
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)",
              overflow: "hidden",
            }}
          >
            {loading ? (
              <div
                style={{
                  padding: "48px 24px",
                  textAlign: "center",
                  color: "#d1d5db",
                  fontSize: "16px",
                }}
              >
                Cargando usuarios...
              </div>
            ) : users.length === 0 ? (
              <div
                style={{
                  padding: "48px 24px",
                  textAlign: "center",
                  color: "#9ca3af",
                  fontSize: "16px",
                }}
              >
                No hay usuarios registrados
              </div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    color: "#ffffff",
                  }}
                >
                  <thead>
                    <tr
                      style={{
                        borderBottom: "1px solid #374151",
                        background: "rgba(255, 255, 255, 0.05)",
                      }}
                    >
                      <th
                        style={{
                          padding: "16px 24px",
                          textAlign: "left",
                          fontWeight: "600",
                          fontSize: "13px",
                          color: "#9ca3af",
                          textTransform: "uppercase",
                          letterSpacing: "0.5px",
                        }}
                      >
                        Nombre
                      </th>
                      <th
                        style={{
                          padding: "16px 24px",
                          textAlign: "left",
                          fontWeight: "600",
                          fontSize: "13px",
                          color: "#9ca3af",
                          textTransform: "uppercase",
                          letterSpacing: "0.5px",
                        }}
                      >
                        Email
                      </th>
                      <th
                        style={{
                          padding: "16px 24px",
                          textAlign: "left",
                          fontWeight: "600",
                          fontSize: "13px",
                          color: "#9ca3af",
                          textTransform: "uppercase",
                          letterSpacing: "0.5px",
                        }}
                      >
                        Rol
                      </th>
                      <th
                        style={{
                          padding: "16px 24px",
                          textAlign: "center",
                          fontWeight: "600",
                          fontSize: "13px",
                          color: "#9ca3af",
                          textTransform: "uppercase",
                          letterSpacing: "0.5px",
                        }}
                      >
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u, idx) => (
                      <tr
                        key={u.email}
                        style={{
                          borderBottom: "1px solid #374151",
                          background: idx % 2 === 0 ? "transparent" : "rgba(255, 255, 255, 0.02)",
                          transition: "background 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = idx % 2 === 0 ? "transparent" : "rgba(255, 255, 255, 0.02)";
                        }}
                      >
                        <td
                          style={{
                            padding: "16px 24px",
                            fontSize: "14px",
                            fontWeight: "500",
                          }}
                        >
                          {u.name || "—"}
                        </td>
                        <td
                          style={{
                            padding: "16px 24px",
                            fontSize: "14px",
                            color: "#d1d5db",
                          }}
                        >
                          {u.email}
                        </td>
                        <td
                          style={{
                            padding: "16px 24px",
                            fontSize: "14px",
                          }}
                        >
                          <span
                            style={{
                              display: "inline-block",
                              padding: "4px 12px",
                              borderRadius: "12px",
                              background: u.role === "admin" 
                                ? "rgba(220, 38, 38, 0.2)" 
                                : "rgba(59, 130, 246, 0.2)",
                              color: u.role === "admin" ? "#fca5a5" : "#93c5fd",
                              fontSize: "12px",
                              fontWeight: "600",
                              textTransform: "capitalize",
                            }}
                          >
                            {u.role === "admin" ? "👑 Admin" : "👤 Usuario"}
                          </span>
                        </td>
                        <td
                          style={{
                            padding: "16px 24px",
                            textAlign: "center",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              gap: "8px",
                              justifyContent: "center",
                            }}
                          >
                            <button
                              onClick={() => changeRole(u.email, "user")}
                              disabled={u.role === "user"}
                              style={{
                                padding: "6px 12px",
                                fontSize: "12px",
                                fontWeight: "600",
                                border: "1px solid #3b82f6",
                                background: u.role === "user" ? "#3b82f6" : "transparent",
                                color: "#3b82f6",
                                borderRadius: "6px",
                                cursor: u.role === "user" ? "default" : "pointer",
                                transition: "all 0.3s ease",
                                opacity: u.role === "user" ? 0.5 : 1,
                              }}
                              onMouseEnter={(e) => {
                                if (u.role !== "user") {
                                  e.target.style.background = "#3b82f6";
                                  e.target.style.color = "white";
                                }
                              }}
                              onMouseLeave={(e) => {
                                if (u.role !== "user") {
                                  e.target.style.background = "transparent";
                                  e.target.style.color = "#3b82f6";
                                }
                              }}
                            >
                              Usuario
                            </button>
                            <button
                              onClick={() => changeRole(u.email, "admin")}
                              disabled={u.role === "admin"}
                              style={{
                                padding: "6px 12px",
                                fontSize: "12px",
                                fontWeight: "600",
                                border: "1px solid #dc2626",
                                background: u.role === "admin" ? "#dc2626" : "transparent",
                                color: "#dc2626",
                                borderRadius: "6px",
                                cursor: u.role === "admin" ? "default" : "pointer",
                                transition: "all 0.3s ease",
                                opacity: u.role === "admin" ? 0.5 : 1,
                              }}
                              onMouseEnter={(e) => {
                                if (u.role !== "admin") {
                                  e.target.style.background = "#dc2626";
                                  e.target.style.color = "white";
                                }
                              }}
                              onMouseLeave={(e) => {
                                if (u.role !== "admin") {
                                  e.target.style.background = "transparent";
                                  e.target.style.color = "#dc2626";
                                }
                              }}
                            >
                              Admin
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Footer */}
          <div
            style={{
              marginTop: "24px",
              textAlign: "center",
              color: "#9ca3af",
              fontSize: "13px",
            }}
          >
            Total de usuarios: {users.length}
          </div>
        </div>
      </div>
    </>
  );
}
