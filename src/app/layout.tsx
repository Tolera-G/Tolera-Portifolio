import "../index.css";
export const metadata = {
  title: "Tolera Girma – Software Engineering Student",
  description: "I like turning problems I see around me into practical tools. Projects, skills and my journey as a software engineering student.",
  openGraph: {
    type: "website",
    title: "Tolera Girma – Software Engineering Student",
    description: "I like turning problems I see around me into practical tools. Projects, skills and my journey as a software engineering student.",
    url: "https://tolera-g.github.io/Tolera-Portifolio",
    images: [{
      url: "https://tolera-g.github.io/Tolera-Portifolio/images/share.png",
      alt: "Tolera Girma, software engineering student, with a portrait photo",
    }],
  },
  twitter: { card: "summary_large_image" },
};;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
        <head>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:wght@400;500&family=Public+Sans:wght@400;600&display=swap" />
</head>
      <body>{children}</body>
    </html>
  );
}