import "./globals.css";

export const metadata = {
  title: "FreeWork — 提前退休案例展示",
  description: "展示国内外年轻人提前退休的真实案例，了解他们是靠什么实现财务自由的。涵盖投资理财、独立开发、自由职业、内容创作等多种方式。",
  keywords: "提前退休,FIRE,财务自由,独立开发,自由职业,被动收入,数字游民",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>
        {children}
      </body>
    </html>
  );
}
