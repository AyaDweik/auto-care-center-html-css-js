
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
   
   
    // ===============================================================================================
   
   
     // ===================== Showong database content in the html ========================
     db.collection('product').get().then(res =>
        {
          var html='';
          var counter = 1;
          var counter_1 = 1;
          var counter_2 = 1;
          var counter_3 = 1;
          var name = ".product";
       // console.log(typeof(res));
       // console.log(res);
   
         res.forEach((doc)=>{
              const info = doc.data();
              var delay =0.1;
              
           //    console.log('document id = ', doc.id);
         
        if(info.title== 'התקנת ווי גרירה' && counter < 4) 
        {
            var html_1 =
             `
            
             <div class="ltn__product-item ltn__product-item-3 text-center ">
                                      <div class="product-img">
                                          <a onclick="sendData()" id='${doc.id}'><img src="${info.picurl}" alt="#"></a>
                                          <!-- <div class="product-badge">
                                              <ul>
                                                  <li class="sale-badge">جديد</li>
                                              </ul>
                                          </div>
                                          <div class="product-hover-action">
                                              <ul>
                                                  <li>
                                                      <a href="#" title="Quick View" data-toggle="modal" data-target="#quick_view_modal">
                                                          <i class="far fa-eye"></i>
                                                      </a>
                                                  </li>
                                                  <li>
                                                      <a href="#" title="Add to Cart" data-toggle="modal" data-target="#add_to_cart_modal">
                                                          <i class="fas fa-shopping-cart"></i>
                                                      </a>
                                                  </li>
                                                  <li>
                                                      <a href="#" title="Wishlist" data-toggle="modal" data-target="#liton_wishlist_modal">
                                                          <i class="far fa-heart"></i></a>
                                                  </li>
                                              </ul>
                                          </div> -->
                                      </div>
                                      <div class="product-info">
                                      
                                          <h2 class="product-title">${info.product_descriptionar}</h2>
                                        
                                 
                                      </div>
                                      </div>
                                
   
                                
      
           `;
                // console.log('the title is  התקנת ווי גרירה');
               //  console.log('selector name : ', name+'_3'+counter);
               //  console.log('document id  : ', doc.id);
               //  console.log('title of the service : ', info.title);
              
                const p =document.querySelector(name+'_3'+counter);
   
                p.innerHTML = html_1;
                counter +=1;
        }
        else
        if(info.title== 'התקנת מערכות מולטימדיה ומיגון לרכב' && counter_1 < 4)
        {
            
            var html_2 =
             `
            
             <div class="ltn__product-item ltn__product-item-3 text-center ">
                                      <div class="product-img">
                                          <a onclick="sendData()" id='${doc.id}'><img src="${info.picurl}" alt="#"></a>
                                          <!-- <div class="product-badge">
                                              <ul>
                                                  <li class="sale-badge">جديد</li>
                                              </ul>
                                          </div>
                                          <div class="product-hover-action">
                                              <ul>
                                                  <li>
                                                      <a href="#" title="Quick View" data-toggle="modal" data-target="#quick_view_modal">
                                                          <i class="far fa-eye"></i>
                                                      </a>
                                                  </li>
                                                  <li>
                                                      <a href="#" title="Add to Cart" data-toggle="modal" data-target="#add_to_cart_modal">
                                                          <i class="fas fa-shopping-cart"></i>
                                                      </a>
                                                  </li>
                                                  <li>
                                                      <a href="#" title="Wishlist" data-toggle="modal" data-target="#liton_wishlist_modal">
                                                          <i class="far fa-heart"></i></a>
                                                  </li>
                                              </ul>
                                          </div> -->
                                      </div>
                                      <div class="product-info">
                                          <!-- <div class="product-ratting">
                                              <ul>
                                                  <li><a href="#"><i class="fas fa-star"></i></a></li>
                                                  <li><a href="#"><i class="fas fa-star"></i></a></li>
                                                  <li><a href="#"><i class="fas fa-star"></i></a></li>
                                                  <li><a href="#"><i class="fas fa-star-half-alt"></i></a></li>
                                                  <li><a href="#"><i class="far fa-star"></i></a></li>
                                              </ul>
                                          </div> -->
                                          <br>
                                          <h2 class="product-title">  ${info.product_descriptionar}</h2>
                                         
                                 
                                      </div>
                                      </div>
                                
   
                                
      
           `;
                // console.log('the title is  התקנת ווי גרירה');
               //  console.log('selector name : ', name+counter_1);
               //  console.log('title of the service : ', info.title);
                const p =document.querySelector(name+counter_1);
                if( counter_1 == 4)
                {
                    console.log('im in the 4th div', info.picurl);
                }
   
                p.innerHTML = html_2;
                counter_1 +=1;
        }
        else
        if(info.title== 'תיקון עגלות ונגררים' && counter_2 < 4)
        {
            var html_3 =
             `
            
             <div class="ltn__product-item ltn__product-item-3 text-center ">
                                      <div class="product-img">
                                          <a onclick="sendData()" id='${doc.id}'><img src="${info.picurl}" alt="#"></a>
                                          <!-- <div class="product-badge">
                                              <ul>
                                                  <li class="sale-badge">جديد</li>
                                              </ul>
                                          </div>
                                          <div class="product-hover-action">
                                              <ul>
                                                  <li>
                                                      <a href="#" title="Quick View" data-toggle="modal" data-target="#quick_view_modal">
                                                          <i class="far fa-eye"></i>
                                                      </a>
                                                  </li>
                                                  <li>
                                                      <a href="#" title="Add to Cart" data-toggle="modal" data-target="#add_to_cart_modal">
                                                          <i class="fas fa-shopping-cart"></i>
                                                      </a>
                                                  </li>
                                                  <li>
                                                      <a href="#" title="Wishlist" data-toggle="modal" data-target="#liton_wishlist_modal">
                                                          <i class="far fa-heart"></i></a>
                                                  </li>
                                              </ul>
                                          </div> -->
                                      </div>
                                      <div class="product-info">
                                          <!-- <div class="product-ratting">
                                              <ul>
                                                  <li><a href="#"><i class="fas fa-star"></i></a></li>
                                                  <li><a href="#"><i class="fas fa-star"></i></a></li>
                                                  <li><a href="#"><i class="fas fa-star"></i></a></li>
                                                  <li><a href="#"><i class="fas fa-star-half-alt"></i></a></li>
                                                  <li><a href="#"><i class="far fa-star"></i></a></li>
                                              </ul>
                                          </div> -->
                                          <br>
                                          <h2 class="product-title">${info.product_descriptionar}</h2>
                                         
                                 
                                      </div>
                                      </div>
                                
                    
                                
      
           `;
                // console.log('the title is  התקנת ווי גרירה');
               //  console.log('selector name : ', name+'_4'+counter_2);
               //  console.log('title of the service : ', info.title);
                const p =document.querySelector(name+'_4'+counter_2);
   
                p.innerHTML = html_3;
                counter_2 +=1;
        }
        else
        if(info.title== 'התקנת גגונים' && counter_3 < 4 )
        {
          
            var html_4 =
             `
            
             <div class="ltn__product-item ltn__product-item-3 text-center ">
                                      <div class="product-img">
                                          <a onclick="sendData()" id='${doc.id}'><img src="${info.picurl}" alt="#"></a>
                                          <!-- <div class="product-badge">
                                              <ul>
                                                  <li class="sale-badge">جديد</li>
                                              </ul>
                                          </div>
                                          <div class="product-hover-action">
                                              <ul>
                                                  <li>
                                                      <a href="#" title="Quick View" data-toggle="modal" data-target="#quick_view_modal">
                                                          <i class="far fa-eye"></i>
                                                      </a>
                                                  </li>
                                                  <li>
                                                      <a href="#" title="Add to Cart" data-toggle="modal" data-target="#add_to_cart_modal">
                                                          <i class="fas fa-shopping-cart"></i>
                                                      </a>
                                                  </li>
                                                  <li>
                                                      <a href="#" title="Wishlist" data-toggle="modal" data-target="#liton_wishlist_modal">
                                                          <i class="far fa-heart"></i></a>
                                                  </li>
                                              </ul>
                                          </div> -->
                                      </div>
                                      <div class="product-info">
                                          <!-- <div class="product-ratting">
                                              <ul>
                                                  <li><a href="#"><i class="fas fa-star"></i></a></li>
                                                  <li><a href="#"><i class="fas fa-star"></i></a></li>
                                                  <li><a href="#"><i class="fas fa-star"></i></a></li>
                                                  <li><a href="#"><i class="fas fa-star-half-alt"></i></a></li>
                                                  <li><a href="#"><i class="far fa-star"></i></a></li>
                                              </ul>
                                          </div> -->
                                          <br>
                                          <h2 class="product-title"> ${info.product_descriptionar}</h2>
                                         
                                 
                                      </div>
                                      </div>
   
                                      
   
                                
                                     
      
           `;
          
     
                // console.log('the title is  התקנת ווי גרירה');
               //  console.log('selector name : ', name+'_1'+counter_3);
               //  console.log('title of the service : ', info.title);
                const p1 =document.querySelector(name+'_1'+counter_3);
   
                p1.innerHTML = html_4;
                counter_3 +=1;
                
               
        }
        
        else
        {
            console.log('the title is not a service here ', info.title_ar);
            // const p =document.querySelector(name+counter);
            // p.innerHTML = html;
        }
       
       
   
            //  console.log(info);
            //  console.log("selector name : ", p);
             
           
         })
   
       });
   //  ==============================================end of database content ============================================
   
   
   function sendData()
   {
       
     
       const id = event.srcElement.id;
       // console.log(typeof(id));
       
       // console.log("The sent document id = " ,id );
      
         window.location.href = "product-details-ar.html?ProductId=" + id;
       //   location.hash = ''+id;
      
   }
      