import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import jwt_decode from 'jwt-decode'; 

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const token = localStorage.getItem('token'); 

    if (!token) {
      this.router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
      return false;
    }
    try {
      const decoded: any = jwt_decode(token);

       const exp = decoded.exp * 1000; 
      if (Date.now() > exp) {
        localStorage.removeItem('token');
        this.router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
        return false;
      }
    return true;
    } catch (error) {
      localStorage.removeItem('token');
      this.router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
      return false;
    }
  }
}
