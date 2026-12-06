import clsx from "clsx";

import sprite from "@/assets/icons/sprite.svg?no-inline";

import styles from "./Icon.module.scss";

export type IconName =
	| "burger-menu"
	| "calendar"
	| "cat-footprint"
	| "check"
	| "chevron-down"
	| "chevron-right"
	| "cross-small"
	| "edit"
	| "eye"
	| "eye-off"
	| "female"
	| "heart"
	| "male"
	| "male-female"
	| "plus"
	| "search"
	| "star"
	| "trash"
	| "upload-cloud"
	| "user";

interface IconProps {
	name: IconName;
	className?: string;
}

const Icon = ({ name, className }: IconProps) => {
	return (
		<svg className={clsx(styles.icon, className)} aria-hidden="true">
			<use href={`${sprite}#${name}-icon`} />
		</svg>
	);
};

export default Icon;
