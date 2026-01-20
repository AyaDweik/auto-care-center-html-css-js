 const addproduct = document.querySelector('#add-product');
 const contactForm = document.querySelector('#product-dev');
 const inputtimg = document.querySelector('#inputimage');
//  const categories = document.querySelector('#categories');



var picurl='';

    


// ==========================Initialize Firebase==========================================//
// This project is a static site, so browser JS cannot read `.env` directly.
// Instead, we load config from `public/js/firebase-config.js` (git-ignored) which sets:
//   window.FIREBASE_CONFIG = { ... }
//
// See: `public/js/firebase-config.example.js`

if (!window.FIREBASE_CONFIG) {
  throw new Error(
    "Missing Firebase config. Create `public/js/firebase-config.js` (copy from `public/js/firebase-config.example.js`)."
  );
}

firebase.initializeApp(window.FIREBASE_CONFIG);
  firebase.analytics();
  const db = firebase.firestore();

       // update firestore settings
    db.settings({ timestampsInSnapshots: true });


    // ===============================================================================================

   

   // ===============================================================================================
    

      
        // ======================== image upload handler ============================
        inputtimg.addEventListener('change', async (e) => 
        {
  
          
          const file = e.target.files[0];
          const storageref = firebase.storage().ref();
          const fileref = storageref.child(file.name);
          await fileref.put(file);
          // console.log('image uploaded successfully');
          const imageurl = await fileref.getDownloadURL();
          // console.log(imageurl);
          picurl = imageurl;

         
         
  
  
        });

      


    //  =============================  Submit Handling  ================================================

      addproduct.addEventListener('submit' , (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        var product_description= formData.get('product_description');
        var product_descriptionar = formData.get('product_descriptionar');
        var product_name = formData.get('product_name');
        var product_namear = formData.get('product_namear');
        var hebrew= formData.get('hebrew');
        var arabic= formData.get('arabic');
        var english= formData.get('english');
        var old_price =formData.get('old-price');
        var new_price =formData.get('new-price');
        var sel = document.getElementById("categories");
        var category= sel.options[sel.selectedIndex].text;
        var title_ar=' ';

        //========== To Store The title in Arabic======================
        if(category == 'התקנת מערכות מולטימדיה ומיגון לרכב')
        {
          title_ar = 'تركيب أنظمة الوسائط المتعددة وحماية السيارة';
        }
        else
        if (category == 'התקנת גגונים')
        {
          title_ar = 'تركيب الأسطح';
        }
        else
        if(category == 'התקנת ווי גרירה')
        {
          title_ar = 'تركيب خطافات جر';
        }
        else
        if(category == 'תיקון עגלות ונגררים')
        {
          title_ar = 'تصليح العربات والمقطورات';
        }

        // console.log('Product name is  : ', product_name );


        
        

       
        db.collection("product").add({
            title: category,
            title_ar : title_ar,
            product_name: product_name,
            product_namear : product_namear,
            product_description : product_description,
            product_descriptionar:product_descriptionar,          
            hebrew: formData.get('hebrew'),
            arabic: formData.get('arabic'),
            english: formData.get('english'),
            old_price: old_price,
            new_price: new_price,
            price: new_price,
            picurl: picurl,
            
        })

     //================================ Upload Image ====================================================//
     
      
        

      });

    

      // ===================== Showong database content in the html ========================
      db.collection('product').get().then(res =>
        {
          var html='';
         
         
         res.forEach((doc)=>{
          
              const info = doc.data();
              var delay =0.1;
             
              html +=
               `
            <div class="row" style="background-color: #e4ecf2;" dir='rtl'>
 
             <div class = "about-us-info-wrap col-lg-6 align-self-center">
                 <br> 
                 <h1>${info.title} </h1>
                 <hr style="border: 2px solid #ec9020;"> 
                 <h2> Hebrew Description </h2>
                 <p> ${info.hebrew} </p>
                 <h2> Arabic Description </h2>
                 <p> ${info.arabic} </p>
                 <h2> English Description </h2>
                 <p> ${info.english} </p>
 
               
                 
             </div>
          
 
             <div class = "col-lg-6 align-self-left" >

                <br><br>
                <h1> Product Picture</h1>
                <img src='${info.picurl}' title="product image" >
 
               </div>
               

             
        
           </div>
           <br > 
        

        
             `;
                     contactForm.innerHTML = html;
 
            //  console.log(info);
             
           
         })
 
       });
//  ==============================================end of database content ============================================

