import { Component, inject, signal } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { form, FormField, FormRoot } from "@angular/forms/signals";

import { Alert } from "../../components/alert/alert";
import { LoginData } from "../../types";

@Component({
    selector: 'app-login',
    templateUrl: './login.html',
    imports: [FormField, FormRoot, Alert],
})
export class LoginPage {
    private route = inject(ActivatedRoute);
    private router = inject(Router);
    showAlert = signal(false);

    constructor() {
        this.route.queryParams.subscribe((params) => {
            this.showAlert.set(params['showAlert'] === 'true');
        });
        console.log('showAlert: ', this.showAlert());
    };

    

    loginModel = signal<LoginData>({
        username: '',
        password: '',
    });

    async onSubmit() {
        const formData = this.loginModel();
        console.log(formData);
        //TODO: Send to server

        // TODO: navigate only if successful!
        this.router.navigate(['/'], { queryParams: {
            showLoginAlert: true,
        } });

    }

    loginForm = form(
        this.loginModel,
        {
            submission: {
                action: async () => this.onSubmit()
            }
        }
    )

}