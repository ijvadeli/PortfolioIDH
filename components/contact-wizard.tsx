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

export const ContactWizard = () => {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>
            <Image src="/gifs/contact-wizard.png" width={25} height={25} alt="wizard" className="float-left"/>
            {/* Contact Wizard */}
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <p>Welcome traveler, where doth thee wish to travel to..?</p>
            <NavigationMenuLink asChild>
                <Link href="https://github.com/ijvadeli" aria-label="Link to my GitHub profile" target="_blank">GitHub</Link>
            </NavigationMenuLink>
            <NavigationMenuLink asChild>
                <Link href="mailto:idhvandelindt@gmail.com" aria-label="Link to my GitHub profile" target="_blank">E-Mail</Link>
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
};
