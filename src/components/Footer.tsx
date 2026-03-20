import logo from '@/assets/logo.png';

const Footer = () => {
  return (
    <footer className="bg-card/50 border-t border-border/50 py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Ghiblist Logo" className="h-36 w-auto" />
          </div>
          <p className="text-sm text-muted-foreground text-center">
            A tribute to Studio Ghibli's magical artistry
          </p>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Ghiblist
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
