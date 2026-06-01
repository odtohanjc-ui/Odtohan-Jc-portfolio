const links = [
  {
    label: "Insta",
    href: "https://www.instagram.com/jeysizx?igsh=em5xejloc2ptcm81",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/zinxy.rites",
  },
  {
    label: "Discord",
    href: "https://discord.com/users/758916925241032734",
  },
];

export default function Socials() {
  return (
    <div id="socials" className="socials">
      <h2>Socials:</h2>
      <p>
        {links.map((link, i) => (
          <span key={link.label}>
            {i > 0 && " | "}
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          </span>
        ))}
      </p>
    </div>
  );
}
