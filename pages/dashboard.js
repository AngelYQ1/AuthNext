import { useSession, signOut, signIn } from "next-auth/react";

export default function Dashboard() {
  const { data: session } = useSession();

  if (!session) {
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
            overflow: "hidden",
          }}
        >
          <div
            style={{
              background: "rgba(0, 0, 0, 0.85)",
              backdropFilter: "blur(10px)",
              borderRadius: "16px",
              padding: "40px 48px",
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)",
              maxWidth: "450px",
              width: "100%",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "48px",
                marginBottom: "24px",
              }}
            >
              🔐
            </div>
            <h1
              style={{
                fontSize: "32px",
                fontWeight: "700",
                margin: "0 0 12px 0",
                color: "#ffffff",
                letterSpacing: "-0.8px",
              }}
            >
              Acceso Requerido
            </h1>
            <p
              style={{
                fontSize: "15px",
                color: "#d1d5db",
                margin: "0 0 32px 0",
                lineHeight: "1.6",
              }}
            >
              Para acceder al dashboard, necesitas iniciar sesión con tu cuenta.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <button
                onClick={() => signIn("google", { prompt: "select_account" })}
                style={{
                  padding: "13px 24px",
                  fontSize: "15px",
                  fontWeight: "600",
                  border: "none",
                  borderRadius: "8px",
                  background: "#1f2937",
                  color: "#ffffff",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.3)",
                  transition: "all 0.3s ease",
                  letterSpacing: "-0.3px",
                }}
                onMouseEnter={(e) => {
                  e.target.style.boxShadow = "0 8px 16px rgba(0, 0, 0, 0.4)";
                  e.target.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.3)";
                  e.target.style.transform = "translateY(0)";
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Iniciar con Google
              </button>

              <button
                onClick={() => signIn("github")}
                style={{
                  padding: "13px 24px",
                  fontSize: "15px",
                  fontWeight: "600",
                  border: "none",
                  borderRadius: "8px",
                  background: "linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",
                  color: "white",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  boxShadow: "0 4px 12px rgba(220, 38, 38, 0.3)",
                  transition: "all 0.3s ease",
                  letterSpacing: "-0.3px",
                }}
                onMouseEnter={(e) => {
                  e.target.style.boxShadow = "0 8px 20px rgba(220, 38, 38, 0.4)";
                  e.target.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.boxShadow = "0 4px 12px rgba(220, 38, 38, 0.3)";
                  e.target.style.transform = "translateY(0)";
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                Iniciar con GitHub
              </button>
            </div>

            <p
              style={{
                fontSize: "13px",
                color: "#6b7280",
                margin: "24px 0 0 0",
                lineHeight: "1.5",
              }}
            >
              ¿Ya tienes cuenta? Inicia sesión arriba. Si es tu primera vez, se creará una automáticamente.
            </p>
          </div>

          <style jsx>{`
            @keyframes slideIn {
              from {
                opacity: 0;
                transform: translateY(20px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }

            div {
              animation: slideIn 0.6s ease-out;
            }
          `}</style>
        </div>
      </>
    );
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
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            background: "rgba(0, 0, 0, 0.85)",
            backdropFilter: "blur(10px)",
            borderRadius: "20px",
            padding: "40px 48px",
            boxShadow: "0 25px 70px rgba(0, 0, 0, 0.5)",
            maxWidth: "500px",
            width: "100%",
            textAlign: "center",
          }}
        >
          {/* Foto de perfil */}
          <div
            style={{
              marginBottom: "28px",
            }}
          >
            <img
              src={session.user.image}
              alt="Foto de perfil"
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                border: "4px solid #dc2626",
                boxShadow: "0 10px 30px rgba(220, 38, 38, 0.2)",
                objectFit: "cover",
              }}
            />
          </div>

          {/* Nombre */}
          <h1
            style={{
              fontSize: "36px",
              fontWeight: "700",
              margin: "0 0 8px 0",
              color: "#ffffff",
              letterSpacing: "-0.8px",
              lineHeight: "1.2",
            }}
          >
            {session.user.name}
          </h1>

          {/* Subtitle: usuario */}
          <p
            style={{
              fontSize: "14px",
              color: "#d1d5db",
              margin: "0 0 24px 0",
              fontWeight: "500",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            Usuario
          </p>

          {/* Divider */}
          <div
            style={{
              height: "1px",
              background: "linear-gradient(90deg, transparent, #374151, transparent)",
              margin: "24px 0",
            }}
          />

          {/* Email */}
          <div
            style={{
              marginBottom: "24px",
            }}
          >
            <p
              style={{
                fontSize: "12px",
                color: "#9ca3af",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                margin: "0 0 6px 0",
                fontWeight: "600",
              }}
            >
              Correo Electrónico
            </p>
            <p
              style={{
                fontSize: "15px",
                color: "#ffffff",
                margin: "0",
                fontWeight: "500",
              }}
            >
              {session.user.email}
            </p>
          </div>

          {/* Role info */}
          {session.user.role && (
            <div
              style={{
                marginBottom: "28px",
              }}
            >
              <p
                style={{
                  fontSize: "12px",
                  color: "#9ca3af",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  margin: "0 0 6px 0",
                  fontWeight: "600",
                }}
              >
                Rol
              </p>
              <div
                style={{
                  display: "inline-block",
                  background: session.user.role === "admin" 
                    ? "linear-gradient(135deg, #dc2626 0%, #991b1b 100%)" 
                    : "linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)",
                  color: "white",
                  padding: "6px 16px",
                  borderRadius: "20px",
                  fontSize: "13px",
                  fontWeight: "600",
                  textTransform: "capitalize",
                  boxShadow: session.user.role === "admin" 
                    ? "0 4px 12px rgba(220, 38, 38, 0.3)"
                    : "0 4px 12px rgba(59, 130, 246, 0.3)",
                }}
              >
                {session.user.role === "admin" ? "👑 Administrador" : "👤 Usuario"}
              </div>
            </div>
          )}

          {/* Divider */}
          <div
            style={{
              height: "1px",
              background: "linear-gradient(90deg, transparent, #374151, transparent)",
              margin: "28px 0",
            }}
          />

          {/* Logout button */}
          <button
            onClick={() => signOut()}
            style={{
              width: "100%",
              padding: "13px 24px",
              fontSize: "15px",
              fontWeight: "600",
              border: "none",
              borderRadius: "8px",
              background: "linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",
              color: "white",
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(220, 38, 38, 0.3)",
              transition: "all 0.3s ease",
              letterSpacing: "-0.3px",
            }}
            onMouseEnter={(e) => {
              e.target.style.boxShadow = "0 8px 20px rgba(220, 38, 38, 0.4)";
              e.target.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.boxShadow = "0 4px 12px rgba(220, 38, 38, 0.3)";
              e.target.style.transform = "translateY(0)";
            }}
          >
            Cerrar Sesión
          </button>

          {/* Link a admin si es admin */}
          {session.user.role === "admin" && (
            <div style={{ marginTop: "16px" }}>
              <a
                href="/admin"
                style={{
                  display: "inline-block",
                  fontSize: "14px",
                  color: "#dc2626",
                  textDecoration: "none",
                  fontWeight: "600",
                  padding: "8px 12px",
                  borderRadius: "6px",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "rgba(220, 38, 38, 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "transparent";
                }}
              >
                → Ir al Panel de Administración
              </a>
            </div>
          )}
        </div>

        <style jsx>{`
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          div {
            animation: slideIn 0.6s ease-out;
          }
        `}</style>
      </div>
    </>
  );
}
