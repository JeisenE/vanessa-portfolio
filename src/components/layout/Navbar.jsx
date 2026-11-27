import { Menu, X } from "lucide-react";
import { navigation } from "@/data/navigation";
import { useDisclosure } from "@/hooks/useDisclosure";

export function Navbar() {
  const { isOpen, close, toggle } = useDisclosure();
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-maroon text-cream">
      <nav aria-label="Primary" className="mx-auto flex h-12 max-w-6xl items-center justify-between px-5">
        <button className="md:hidden" aria-expanded={isOpen} aria-label="Toggle menu" onClick={toggle}>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <ul className={`${isOpen ? "flex" : "hidden"} absolute left-0 top-12 w-full flex-col gap-4 bg-maroon p-5 md:static md:flex md:w-full md:flex-row md:justify-between md:p-0`}>
          {navigation.map(({ label, href }) => (
            <li key={href}>
              <a href={href} onClick={close} className="text-[10px] font-bold uppercase tracking-[0.25em] hover:opacity-70 focus-visible:underline">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
