import { Actions } from "../enums/actions.enum";

export class MenuSidebar {
	name?: string;
	icon?: string;
	permission?: Actions[];
	visibleSubMenus?: boolean;
	routerLink?: string[];
	subMenus?: MenuSidebar[];
}
