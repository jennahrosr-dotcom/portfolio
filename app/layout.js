import "./globals.css";

export const metadata = {
  title: "Endah Nurjannah | UI/UX Designer & Frontend Engineer",
  description:
    "Portfolio of Endah Nurjannah Binti Roslan — UI/UX Designer transitioning into Software Engineering specializing in Next.js, React, Python automation, and user-centered design.",
  keywords: [
    "Frontend Engineer",
    "UI/UX Designer",
    "Next.js Portfolio",
    "Python Automation",
    "React Developer",
    "Software Engineer Malaysia",
  ],
  authors: [{ name: "Endah Nurjannah Binti Roslan" }],
  openGraph: {
    title: "Endah Nurjannah | Portfolio",
    description: "UI/UX Designer & Frontend Engineer specializing in Next.js and Python workflow automation.",
    url: "https://endahnurjannah.vercel.app",
    siteName: "Endah Nurjannah Portfolio",
    images: [
      {
        url: "/endah.jpg",
        width: 1200,
        height: 630,
        alt: "Endah Nurjannah Portfolio Showcase",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-slate-950 text-slate-100 antialiased font-sans selection:bg-teal-500 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}