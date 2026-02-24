const { createApp } = Vue;

createApp({
  data(){
    return{
      foods:[
        {name:"Sate Ayam",price:25000,img:"sate.jpg"},
        {name:"Ayam Geprek",price:15000, img:"ayam.webp"},
        {name:"Nasi Goreng",price:18000, img:"nasgor.jpg"},
        {name:"Mie Goreng",price:17000, img:"mie.jpg"},
        {name:"Ayam Bakar",price:15000, img:"panggang.jpg"},
        {name:"ice Teh",price:16000, img:"esteh.jpg"}
      ],

      cart: JSON.parse(localStorage.getItem("cart")) || [],
      showCart:false
    }
  },

  computed:{
    totalQty(){
      return this.cart.reduce((t,i)=>t+i.qty,0);
    },

    totalPrice(){
      return this.cart.reduce((t,i)=>t+i.qty*i.price,0);
    }
  },

  methods:{

    addToCart(food){
      const item = this.cart.find(i=>i.name===food.name);

      if(item){
        item.qty++;
      }else{
        this.cart.push({...food, qty:1});
      }

      this.showCart = true; // auto buka cart
      this.saveCart();
    },

    decrease(item){
      item.qty--;

      if(item.qty <= 0){
        this.cart = this.cart.filter(i => i !== item);
      }

      this.saveCart();
    },

    increase(item){
      item.qty++;
      this.saveCart();
    },

    openCart(){
      this.showCart = true;
    },

    closeCart(){
      this.showCart = false;
    },

    saveCart(){
      localStorage.setItem("cart", JSON.stringify(this.cart));
    }
  },

  watch:{
    cart:{
      deep:true,
      handler(){
        localStorage.setItem("cart", JSON.stringify(this.cart));
      }
    }
  }

}).mount("#app");