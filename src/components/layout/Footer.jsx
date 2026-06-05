import { FiFacebook, FiInstagram, FiTwitter, FiLinkedin } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-16 py-8">
      <div className="max-w-4xl mx-auto px-6 flex flex-col items-center gap-4">
        <div className="flex items-center gap-6">
          {[
            { Icon: FiFacebook,  href: "#" },
            { Icon: FiInstagram, href: "#" },
            { Icon: FiTwitter,   href: "https://twitter.com" },
            { Icon: FiLinkedin,  href: "https://linkedin.com" },
          ].map(({ Icon, href }, i) => (
            <a key={i} href={href} target="_blank" rel="noreferrer"
              className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors">
              <Icon size={20} />
            </a>
          ))}
        </div>
        <p className="text-xs text-gray-400 dark:text-gray-500">Copyright ©2020 All rights reserved</p>
      </div>
    </footer>
  );
}
