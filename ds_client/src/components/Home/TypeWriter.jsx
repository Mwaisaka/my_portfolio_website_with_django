import { useEffect, useState } from "react";

function TypeWriter() {
  const roles = [
    "Full-Stack Web Developer",
    "React Developer",
    "Python Developer",
    "API Developer",
    "Web Scraping Specialist",
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    let delay = isDeleting ? 45 : 90;

    if (!isDeleting && text === currentRole) {
      delay = 1800;
    }

    if (isDeleting && text === "") {
      delay = 400;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && text === currentRole) {
        setIsDeleting(true);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setText(
          isDeleting
            ? currentRole.substring(0, text.length - 1)
            : currentRole.substring(0, text.length + 1),
        );
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);

  return (
    <span className="text-orange-500">
      {text}
      <span className="animate-pulse">|</span>
    </span>
  );
}

export default TypeWriter;
