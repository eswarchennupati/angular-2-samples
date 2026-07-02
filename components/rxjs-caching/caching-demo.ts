import {Component} from '@angular/core';
import {FriendsService} from './friends-service';

declare var pendo: any;

@Component({
  providers:[FriendsService],
  templateUrl:'./caching-demo.html'
})
export class CachingDemo{
  
  display = {first:true, second:true};
  
  constructor(private _friendsService:FriendsService){
  }
  
  remove(list){
    this.display[list] = false;
  }
  
  reset(){
    this.display = {first:true, second:true};
  }
  
  clearCache(){
    this._friendsService.clearCache();
    if (typeof pendo !== 'undefined') {
        pendo.track("cache_cleared", {
            cacheTarget: "friends"
        });
    }
  } 
}