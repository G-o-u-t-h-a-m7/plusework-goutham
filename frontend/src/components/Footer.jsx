const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 px-6 py-3 text-center">
      <p className="text-xs text-slate-500">
        © {new Date().getFullYear()} Student Management System
      </p>
    </footer>
  );
};

export default Footer;
