const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-800 py-6 mt-10">
      <div className="container text-center">
        <p className="text-sm">© {new Date().getFullYear()} Elevate. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
