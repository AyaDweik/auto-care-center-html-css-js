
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


 
  // ===================== Showing database content in the index.html main page  ========================
  db.collection('product').get().then(res =>
     {
    var mediacounter=0;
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
                                   
                                   </div>
                                   <div class="product-info">
                                        <br><br>
                                       <h2 class="product-title">${info.product_name}</h2>
                                     
                              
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
     if(info.title== 'התקנת מערכות מולטימדיה ומיגון לרכב' && counter_1<4)
     {
       
         var html_2 =
          `
         
          <div class="ltn__product-item ltn__product-item-3 text-center ">
                                   <div class="product-img">
                                       <a onclick="sendData()" id='${doc.id}'><img src="${info.picurl}" alt="#"></a>
                                      
                                   </div>
                                   <div class="product-info">
                                   <br><br>
                                     
                                       <h2 class="product-title">${info.product_name}</h2>
                                      
                              
                                   </div>
                                   </div>
                             

                             
   
        `;
             // console.log('the title is  התקנת ווי גרירה');
            //  console.log('selector name : ', name+counter_1);
            //  console.log('title of the service : ', info.title);
             const p =document.querySelector(name+counter_1);
            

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
                                    
                                   </div>
                                   <div class="product-info">
                                     
                                       <br> <br>
                                       <h2 class="product-title">${info.product_name}</h2>
                                      
                              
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
     if(info.title== 'התקנת גגונים' && counter_3 < 4)
     {
       
         var html_4 =
          `
         
          <div class="ltn__product-item ltn__product-item-3 text-center ">
                                   <div class="product-img">
                                       <a onclick="sendData()" id='${doc.id}'><img src="${info.picurl}" alt="#"></a>
                                       
                                   </div>
                                   <div class="product-info">
                                       
                                       <br><br>
                                       <h2 class="product-title">${info.product_name}</h2>
                                      
                              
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
         console.log('the title is not a service here ', info.title);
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
   
      window.location.href = "product-details.html?ProductId=" + id;
    //   location.hash = ''+id;
   
}
   