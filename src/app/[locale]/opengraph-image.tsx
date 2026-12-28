import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { GRADIENTS } from "@/lib/site";

export const alt = "Open Graph";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const OpenGraphImage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 40,
        background: GRADIENTS ? "linear-gradient(120deg, #1e0b3a 35%, #7c3aed 70%, #d02673 100%)" : "#1e0b3a",
        color: "#ffffff",
      }}
    >
      <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -2 }}>{t("title")}</div>
      <div style={{ width: 120, height: 6, background: "#ff7eb6", borderRadius: 3 }} />
    </div>,
    size,
  );
};

export default OpenGraphImage;
