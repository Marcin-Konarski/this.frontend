import { Component, signal } from "@angular/core";
import { RouterLink } from "@angular/router";

import { NavButtons } from "../../types";


@Component({
    selector: 'app-navbar',
    standalone: true,
    templateUrl: './navbar.html',
    imports: [RouterLink],
})
export class Navbar {
    isLoggedIn = true;

    mainButtonText = signal('marcin');
    isLoggedInButtons = signal(this.isLoggedIn);

    dropdownButtonsList: NavButtons[] = [
        {
            id: 1,
            name: "home",
            url: "/home"
        },
        {
            id: 2,
            name: "ble-ble",
            url: "/ble-ble"
        },
        {
            id: 3,
            name: "bomba",
            url: "/bomba"
        },
    ];


}