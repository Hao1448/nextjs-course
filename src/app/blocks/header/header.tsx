"use client";

import Link from "next/link";

import styles from "./styles.module.css";
import { usePathname } from "next/navigation";
import classNames from "classnames";

export const Header = () => {
  const pathname = usePathname();
  return (
    <header>
      <Link
        href="/"
        className={classNames(styles.item, {
          [styles.active]: pathname === "/",
        })}
      >
        Главная
      </Link>
      <Link
        href="/rackets"
        className={classNames(styles.item, {
          [styles.active]: pathname === "/rackets",
        })}
      >
        Ракетки
      </Link>
    </header>
  );
};
