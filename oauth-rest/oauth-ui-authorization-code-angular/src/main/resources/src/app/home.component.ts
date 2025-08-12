import {Component} from '@angular/core';
import {AppService} from './app.service'
 
@Component({
    selector: 'home-header',
    providers: [AppService],
  template: `<div class="container" >
    <button *ngIf="!isLoggedIn" class="btn btn-primary" (click)="login()" type="submit">Login</button>
    <div *ngIf="isLoggedIn" class="content">
        <span>Welcome !!</span>
        <a class="btn btn-default pull-right"(click)="logout()" href="#">Logout</a>
        <br/>
        <foo-details></foo-details>
    </div>
</div>`
})
 
export class HomeComponent {
     public isLoggedIn = false;

    constructor(
        private _service:AppService){
        console.debug("HomeComponent constructor");
    }
 
    ngOnInit(){
        console.debug("HomeComponent ngOnInit()");
        console.debug("isLoggedIn: {}",this.isLoggedIn)
        this.isLoggedIn = this._service.checkCredentials();    
        let i = window.location.href.indexOf('code');
        console.debug("href: {}, href.indexOf('code'): {}",window.location.href, window.location.href.indexOf('code'));
        if(!this.isLoggedIn && i != -1){
            console.debug("i: {}, href.substring(i+5): {}", i, window.location.href.substring(i+5));
            this._service.retrieveToken(window.location.href.substring(i + 5));
        }
        console.debug("On click on login, set href= ", 'http://192.168.0.104:8083/auth/realms/baeldung/protocol/openid-connect/auth?response_type=code&&scope=openid%20write%20read&client_id=' + 
          this._service.clientId + '&redirect_uri='+ this._service.redirectUri)

    }

    login() {
        window.location.href = 'http://192.168.0.104:8083/auth/realms/baeldung/protocol/openid-connect/auth?response_type=code&&scope=openid%20write%20read&client_id=' + 
          this._service.clientId + '&redirect_uri='+ this._service.redirectUri;
    }
 
    logout() {
        this._service.logout();
    }
}