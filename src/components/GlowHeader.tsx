import {
  PopoverGroup,
} from "@headlessui/react";
import {
  GlobeAltIcon,
  FolderOpenIcon,
  UserGroupIcon
} from "@heroicons/react/24/outline";
import {
  CursorArrowRaysIcon
} from "@heroicons/react/20/solid";
import "../App.css";
import { useNavigate } from "react-router-dom";

type GlowHeaderProps = {
  onClick?: () => void;
};

export default function GlowHeader({onClick}: GlowHeaderProps) {
    const navigate = useNavigate();
    return (
    <header className="rounded-3xl m-3 mb-6 special_hover_nav">
        <nav
          aria-label="Global"
          className="mx-auto flex max-w-8xl items-center justify-between p-3 lg:px-5"
        >
          <div className="flex lg:flex-1">
            <button onClick={() => navigate("/")} className="flex -m-1.5 p-2 font-semibold">
              <span className="sr-only">CHECK-TÜRK sitesine yönlendirir</span>
              <span className="special_hover">
                <GlobeAltIcon className="size-6" />
                <text className="px-2">CHECK-TÜRK</text>
              </span>
            </button>
          </div>
          <PopoverGroup className="hidden lg:flex md:flex md:gap-x-12 lg:gap-x-12">
            <a
              href="#"
              className="text-sm/6 font-semibold special_hover select-none"
            >
              <FolderOpenIcon className="size-6 mx-1" />
              Doküman
            </a>
            <a
              href="#"
              className="text-sm/6 font-semibold special_hover select-none"
              onClick={onClick}
            >
              <UserGroupIcon className="size-6 mx-1" />
              Hakkımızda
            </a>
          </PopoverGroup>
          <div className="lg:flex lg:flex-1 md:flex md:gap-x-12 sm:flex sm:gap-x-12 lg:justify-end md:justify-end sm:justify-end select-none">
            <button
              onClick={() => navigate("/tarat")}
              className="text-sm/6 font-semibold special_hover"
            >
              Haber Tarat
              <CursorArrowRaysIcon className="size-6 mx-1"/>
            </button>
          </div>
        </nav>
    </header>
    );
}