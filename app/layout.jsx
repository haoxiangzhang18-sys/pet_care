import "./globals.css";

export const metadata = {
  title: "暖爪宠物洗护 | 温暖专业的宠物护理空间",
  description:
    "暖爪宠物洗护提供专业宠物洗澡、精致护理、猫咪专属护理与幼宠适应护理服务。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
