import Link from "next/link";
import Image from "next/image";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

export const HeroHeader = () => {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>
            <Image src="/gifs/contact-wizard.gif" width={25} height={25} alt="wizard" className="float-left"/>
            Contact
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink asChild>
                <Link href="https://github.com/ijvadeli" aria-label="Link to my GitHub profile" target="_blank">GitHub</Link>
            </NavigationMenuLink>
            <NavigationMenuLink asChild>
                <Link href="mailto:idhvandelindt@gmail.com" aria-label="Link to my GitHub profile" target="_blank">Mail</Link>
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
};
