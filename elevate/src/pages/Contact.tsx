import SectionTitle from "../components/SectionTitle";
import Button from "../components/ui/Button";

const Contact = () => {
  return (
    <>
      <SectionTitle title="Contact Us" />
      <div className="text-center">
        <p>Email: info@elevate.com</p>
        <Button label="Send Message" className="mt-5" />
      </div>
    </>
  );
};

export default Contact;
