import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { ApiResult, LoginData, LoginResponseBody, RegisterData, RegisterResponseBody } from "../../types";
import { firstValueFrom } from "rxjs";



@Injectable({providedIn: 'root'})
export class ApiService {
    private http = inject(HttpClient);
    private baseURL = 'http://localhost:8000'

    private async apiPostTemplate<TReq, TRes>(path: string, body: TReq): Promise<ApiResult<TRes>> {
        const url = `${this.baseURL}${path}`;

        try {
            const response = await firstValueFrom(
                this.http.post<TRes>(url, body, { observe: "response", timeout: 5000 })
            );
            return { ok: true, response };
        } catch (e) {
            const error = e as HttpErrorResponse;
            // console.log("HTTP error:", url, error.status, error.error ?? error.message);
            return { ok: false, error };
        }
    };

    async register(body: RegisterData) {
        return await this.apiPostTemplate<RegisterData, RegisterResponseBody>("/auth/signup", body);
    }

    async login(body: LoginData) {
        return await this.apiPostTemplate<LoginData, LoginResponseBody>("/auth/login", body);
    }

}