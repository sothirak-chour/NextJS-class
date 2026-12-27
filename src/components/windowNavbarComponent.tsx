
"use client";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

import Image from "next/image";
import { MenuList } from "@/lib/menu-list";
import { usePathname, useRouter } from "next/navigation";

export default function WindowNavbarComponent() {
  const pathName = usePathname();
  const router = useRouter();

  return (
    <>
      <a
        href="https://www.shadcnblocks.com"
        className="flex items-center gap-2"
      >
        <Image
          src="https://cdn.shadcnblocks.com/shadcnblocks/block/logos/shadcnblockscom-icon.svg"
          alt="Shadcn UI Navbar"
          width={32}
          height={32}
          priority
          className="h-8 w-8 object-contain"
        />

        <span className="text-lg font-semibold tracking-tighter">
          Shadcnblocks.com
        </span>
      </a>

      <NavigationMenu className="hidden lg:block">
        <NavigationMenuList>
          {MenuList.map(({ url, name }) => (
            <NavigationMenuLink
              key={name}
              href={url}
              className={navigationMenuTriggerStyle()}
              style={{
                color: pathName === url ? "red" : "black",
              }}
            >
              {name}
            </NavigationMenuLink>
          ))}
        </NavigationMenuList>
      </NavigationMenu>

      <div className="hidden items-center gap-4 lg:flex">
        <Button
          variant="outline"
          onClick={() => router.push("/login")}
        >
          Log in
        </Button>

        <Button
          variant="outline"
          onClick={() => router.push("/register")}
        >
          Start for free
        </Button>
      </div>
    </>
  );
}
