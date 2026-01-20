const section_title = document.querySelector('#section_title');
const single_large_img = document.querySelector('#single_large_img');
const title_2 = document.querySelector('#title_2');
const title_3 = document.querySelector('#title_3');
const product_price = document.querySelector('#product_price');
const product_description = document.querySelector('#product_description');
const populer_products = document.querySelector('#populer_products');
const other_products = document.querySelector('#other_products');




// ======================= In The Product Details Page =========================================

// console.log("In app3.js");
// ==========================Initialize Firebase==========================================//
// Load config from `public/js/firebase-config.js` (git-ignored) which sets:
//   window.FIREBASE_CONFIG = { ... }
//
// Copy template: `public/js/firebase-config.example.js`
if (!window.FIREBASE_CONFIG) {
  throw new Error(
    "Missing Firebase config. Create `public/js/firebase-config.js` (copy from `public/js/firebase-config.example.js`)."
  );
}
if (!firebase.apps || !firebase.apps.length) {
  firebase.initializeApp(window.FIREBASE_CONFIG);
}
   firebase.analytics();
   const db = firebase.firestore();
   
       // update firestore settings
    db.settings({ timestampsInSnapshots: true });
   
   
    // ==============================================Database in the Product pages=================================================
    

var counter = 1;
db.collection('product').get().then(res =>
    {
        res.forEach((doc)=>{
            const info = doc.data();
      
        if(counter== 1)
        {
            section_title.innerHTML = `${info.title}`;

            title_2.innerHTML =  `${info.product_description}`;
            title_3.innerHTML = `${info.title}`;
            product_description.innerHTML = `${info.hebrew}`
            product_price.innerHTML = 
            `
                 <span>${info.new_price}</span>
                 <del>${info.old_price}</del>
           
            `;
            single_large_img.innerHTML = 
            `
           
            <img src="${info.picurl}" alt="Image">
            `;

            
            // console.log(info);

        }  
        counter++;
       })
         
        });       
// ================================= Taking The product_Id from the URL================================

var product_details = db.collection("product");
var page_location = window.location.href;

const queryString = window.location.search;
// console.log('query sring : ',queryString);
const urlParams = new URLSearchParams(queryString);
const product_id = urlParams.get('ProductId');


  // ===================== Showing database content in the html ========================
  db.collection('product').get().then(res =>
    {
      var html_1 = ' ';
      var html_2 = ` `;
     var counter_1 = 1;
     var counter_2 = 1
     res.forEach((doc)=>{
          const info = doc.data();
          var delay =0.1;
         
        
        
         if(doc.id == product_id)
         {
             section_title.innerHTML = `${info.title}`;

             title_2.innerHTML =  `${info.product_description}`;
             title_3.innerHTML = `${info.product_description}`;
             product_description.innerHTML = `${info.hebrew}`
             product_price.innerHTML = 
             `
            
             <div class="product-price">

             <span>${info.new_price}</span>
             <del>${info.old_price}</del>
             
          </div>
             `;
             single_large_img.innerHTML = 
             `
            
             <img src="${info.picurl}" alt="Image">
             `;

             
            //  console.log(info);
             
            
         }

         if(counter_1<=12)
         {
            
              html_1+= 
         `
         <li>
        
         <div class="top-rated-product-item clearfix">
             <div class="top-rated-product-img">
                 <a  onclick="change_data()"  ><img src="${info.picurl}" alt="#" id="${doc.id}"></a>
             </div>
             <div class="top-rated-product-info">
                 <!-- <div class="product-ratting">
                     <ul>
                         <li><a href="#"><i class="fas fa-star"></i></a></li>
                         <li><a href="#"><i class="fas fa-star"></i></a></li>
                         <li><a href="#"><i class="fas fa-star"></i></a></li>
                         <li><a href="#"><i class="fas fa-star"></i></a></li>
                         <li><a href="#"><i class="fas fa-star"></i></a></li>
                     </ul>
                 </div> -->
                 <h6>${info.product_description} </h6>

                 <div class="product-price">

                     <span>${info.new_price}</span>
                    <del>${info.old_price}</del> 
                    
                 </div>
             </div>
         </div>
         </li>
        
         `;

         }
        counter_1++;
        populer_products.innerHTML = html_1;

       
       
     })

   });
//  ==============================================end of database content ============================================

function change_data()
{
    // console.log('The href Function ', idd.id);
  
    const id = event.srcElement.id;

    
    // console.log(event.srcElement.id );
   
      window.location.href = "product-details.html?ProductId=" + id;
      location.hash = ''+id;
   
}
   