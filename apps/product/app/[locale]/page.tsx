import { getTranslations } from "next-intl/server";
import { Shell } from "@ctlsite/shared";

export default async function ProductHomePage() {
  const t = await getTranslations("Home");

  return (
    <Shell title="product-home">
      <main
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          fontFamily: "system-ui, sans-serif",
          background: "#0a0a0a",
          color: "#fafafa",
        }}
      >
        <div style={{ textAlign: "center", padding: "2rem" }}>
          <h1 style={{ fontSize: "1.5rem", marginBottom: "0.75rem" }}>
            {t("title")}
          </h1>
          <p style={{ opacity: 0.75, maxWidth: "28rem", lineHeight: 1.6 }}>
            {t("description")}
            <code
              style={{
                display: "block",
                marginTop: "1rem",
                fontSize: "0.875rem",
              }}
            >
              {t("devHint")}
            </code>
          </p>
        </div>
      </main>
    </Shell>
  );
}
