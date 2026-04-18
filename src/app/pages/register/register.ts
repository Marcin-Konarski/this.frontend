import { Component, inject, signal } from "@angular/core";
import { Router } from "@angular/router";
import { email, form, FormField, FormRoot, minLength, required, SchemaPathTree, validate } from '@angular/forms/signals';

import { RegisterData } from "../../types";


@Component({
    selector: 'app-register',
    templateUrl: './register.html',
    imports: [FormField, FormRoot],
})
export class RegisterPage {
    private router = inject(Router);
    showErrors = signal(false);

    registerModel = signal<RegisterData>({
        username: '',
        email: '',
        password: '',
        repeatPassword: '',
    });

    private registerSchema(path: SchemaPathTree<RegisterData>) {
        required(path.username, {message: "Username is required"});
        minLength(path.username, 4, {message: "Username must be at least 4 characters"});

        required(path.email, {message: "Email is required"});
        email(path.email, {message: "Enter a valid email address"});

        required(path.password, {message: "Password is required"});
        minLength(path.password, 8, {message: "Password must be at least 8 characters"});

        required(path.repeatPassword, {message: "Repeat password is required"});
        validate(path.repeatPassword, ({ value, valueOf }) => {
            if (value() !== valueOf(path.password)) {
                return {
                    kind: "passwordMismatch",
                    message: "Passwords do not match",
                };
            }
            return null;
        });
    }


    async onSubmit() {
        const formData = this.registerModel();
        console.log(formData.username, formData.email, formData.password, formData.repeatPassword);
        
        // TODO: Send to server
        // const success = await apiCall(formData);
        // if (success) {
        if (true) {
            this.registerForm().reset({
                username: '',
                email: '',
                password: '',
                repeatPassword: '',
            });
            this.showErrors.set(false);

            this.router.navigate(['/login'], { queryParams: {
                showAlert: true, // TODO: change this to `success` variable instead of hardcoded `true`!!!
            } });
        }
    }


    registerForm = form(
        this.registerModel,
        this.registerSchema,
        {
            submission: {
                action: async () => this.onSubmit()
            }
        }
    );

}