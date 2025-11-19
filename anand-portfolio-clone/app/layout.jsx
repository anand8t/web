import './globals.css';

export const metadata = {
  title: "Anand | Portfolio",
  description: "Portfolio of Anand — Product Designer | UI/UX | Motion",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
