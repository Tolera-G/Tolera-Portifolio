import "../index.css";
export const metadata = {
  title: "Tolera Girma | Portfolio",
};

export default function RootLayout({ children }) {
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