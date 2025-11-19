export default function Footer(){
  return (
    <footer className="py-12 text-sm text-neutral-500">
      <div className="container">
        © {new Date().getFullYear()} Anand — Portfolio
      </div>
    </footer>
  );
}
