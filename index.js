// fetch("https://newsapi.org/v2/everything?q=tesla&from=2025-08-27&sortBy=publishedAt&apiKey=769e8089b21541138923dd9a9eea7a9d")
// .then((response) => {
//      return response.json()
// })
// .then((data) => {
//     let articles = data.articles;
//     articles.forEach(element => {
//         console.log(element.name);
        
//     });
// })


let div_business = document.querySelector(".business")
async function getData1() {
  const res = await fetch("https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=769e8089b21541138923dd9a9eea7a9d");
  const data = await res.json();

  data.articles.forEach(business => {
    div_business.innerHTML += `
          <div class="col-3 m-3">
            <div class="card h-100">
               <img src=${business.urlToImage} class="card-img-top" alt="...">
              <div class="card-body">
                <h5 class="card-title">${business.title}</h5>
                <p class="card-text">${business.description}</p>
                <a href="${business.url}" class="btn btn-primary">click here</a>
              </div>
              </div>
           </div>
    `

  });

}

getData1();
let div_entertainment = document.querySelector(".entertainment")
async function getData2() {
  const res1 = await fetch("https://newsapi.org/v2/top-headlines?country=us&category=entertainment&apiKey=769e8089b21541138923dd9a9eea7a9d");
  const data1 = await res1.json();

  data1.articles.forEach(entertainment => {
    div_entertainment.innerHTML += `
          <div class="col-3 m-3">
            <div class="card h-100">
               <img src=${entertainment.urlToImage} class="card-img-top" alt="...">
              <div class="card-body">
                <h5 class="card-title">${entertainment.title}</h5>
                <p class="card-text">${entertainment.description}</p>
                <a href="${entertainment.url}" class="btn btn-primary">click here</a>
              </div>
              </div>
           </div>
    `

  });

}

getData2();
let div_health= document.querySelector(".health")
async function getData3() {
  const res2 = await fetch("https://newsapi.org/v2/top-headlines?country=us&category=health&apiKey=769e8089b21541138923dd9a9eea7a9d");
  const data2 = await res2.json();

  data2.articles.forEach(health => {
    div_health.innerHTML += `
          <div class="col-3 m-3">
            <div class="card h-100">
               <img src=${health.urlToImage} class="card-img-top" alt="...">
              <div class="card-body">
                <h5 class="card-title">${health.title}</h5>
                <p class="card-text">${health.description}</p>
                <a href="${health.url}" class="btn btn-primary">click here</a>
              </div>
              </div>
           </div>
    `

  });

}

getData3();
