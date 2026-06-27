import { ChangeDetectorRef, Component } from '@angular/core';
import { Card } from '../../ui/card/card';
import { ApiService } from '../../api-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product',
  imports: [CommonModule,Card],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {

data:any=[];
constructor(private api:ApiService,private cdr:ChangeDetectorRef) {}

ngOnInit(){
  this.api.getAllProducts().subscribe((res:any)=>{this.data = res
    this.cdr.detectChanges()
  })
}



  /*data: any = [
    {
    id: 1,
    name:"Adidas Sneakers",
    description:"Comfortable for daily use",
    price:3000,
    image:"https://img.tatacliq.com/images/i22//437Wx649H/MP000000025621677_437Wx649H_202503090417081.jpeg",
    },

    {
    id: 2,
    name:"Adidas Running Shoe",
    description:"Comfortable for  high speed Running",
    price:2500,
    image:"https://assets.myntassets.com/w_412,q_50,,dpr_3,fl_progressive,f_webp/assets/images/29884934/2024/8/23/b870b213-7047-4549-ae14-7f266de70e5e1724402267142-ADIDAS-Women-Sports-Shoes-8191724402266805-1.jpg",
    },
    {
    id: 3,
    name:"Adidas Samba",
    description:"Comfortable Premium",
    price:7589,
    image:"https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTVkN9JZ-3-v9AoKr9WUDur42iFpdxWB_ZzE2op2OQ6I0AXqIiooPXPh17JDfDV1ODqvhRdIfkq8by9n9YqZq6KOetnIpD1uo7PiJqMFR0ufUsWa8SK96Ue",
    },

    {
      id:4,
      name:"Bersache Premium Sports ,Gym, Trending Stylish Running Shoes For Men",
      price:1500,
      image:"https://bersache.com/cdn/shop/files/11_0000_IMG_7108_JPG.jpg?v=1754653535&width=2048",
    },

    {
      id :5,
      name:"Nike Pegasus Premium Men's Road Running Shoes",
      price:19250,
      image:"https://adn-static1.nykaa.com/nykdesignstudio-images/pub/media/catalog/product/5/3/5324c8eNike-HQ2592-601_1.jpg?rnd=20200526195200&tr=w-1536"
    },
    {
      id :6,
      name:"Jordan - x Off-White The 10: Air Jordan 1 Chicago sneakers ",
      price:925250,
      image:"https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSF0BaqTKxIl2wimDoGXzz77FZ1DRmL-H02jfDmlSSZZy2NUi53bman2k-tFF1ZXLlw3jQL6wn6GRdgXdv2Wig9tVogIZmKZMhUjMzWA-NZGUWgUqzlMXt_Jw",
    }

  ];*/



}
