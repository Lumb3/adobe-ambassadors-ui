import Brand from "./Brand";
import CopyEmailButton from "../ui/CopyEmailButton";

type FooterGroup = {
  title: string;
  links: [label: string, href: string][];
  email?: string;
};

const groups: FooterGroup[] = [
  {
    title: "Explore",
    links: [
      ["Events & workshops", "/events"],
      ["Our community", "/community"],
      ["Creative resources", "/resources"],
      ["About us", "/about"],
    ],
  },
  {
    title: "Get involved",
    links: [
      ["Become an Ambassador", "/apply"],
      ["Join the executive board", "/leadership"],
      ["Promote your project", "/contact?type=promotion"],
      ["Share feedback", "/contact?type=feedback"],
    ],
  },
  {
    title: "Contact",
    links: [
      ["Join Discord", "https://discord.gg/cwha5jvzR"],
      ["Instagram", "https://www.instagram.com/adobe.uofu/"],
      ["Contact us", "/contact"],
    ],
    email: "adobe_ambassadors@utah.edu",
  },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-intro">
            <Brand light />
            <p>
              Adobe workshops, learning resources, and student projects at the
              University of Utah.
            </p>
          </div>
          {groups.map(({ title, links, email }) => (
            <div className="footer-column" key={title}>
              <h2>{title}</h2>
              {links.map(([label, href]) => (
                <a href={href} key={href}>
                  {label}
                </a>
              ))}
              {email && <CopyEmailButton email={email} className="footer-email" />}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Adobe Student Ambassadors at the
            University of Utah.
          </span>
          <span>Run by students at the University of Utah.</span>
        </div>
        <p className="footer-note">
          Student community website. Organization artwork pending approval.
        </p>
      </div>
    </footer>
  );
}
