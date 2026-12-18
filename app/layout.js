import './globals.css';

export const metadata = { title: 'Komal ke liye 🎂', description: 'Happy Birthday Komal ❤️' };
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,500;1,700&family=Karla:wght@500;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <div className="stars" />
        {children}
      </body>
    </html>
  );
}
