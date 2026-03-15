const movies = [

{
title:"Avengers",
image:"https://picsum.photos/200/300?1",
desc:"Marvel Superhero Movie"
},

{
title:"Batman",
image:"https://picsum.photos/200/300?2",
desc:"Dark Knight Story"
},

{
title:"Spider Man",
image:"https://picsum.photos/200/300?3",
desc:"Marvel Hero Adventure"
},

{
title:"Joker",
image:"https://picsum.photos/200/300?4",
desc:"Psychological Thriller"
},

{
title:"Thor",
image:"https://picsum.photos/200/300?5",
desc:"God of Thunder"
}

];


const movieRow = document.getElementById("movieRow");


movies.forEach(movie => {

const div = document.createElement("div");

div.classList.add("movie-card");

div.innerHTML = `
<img src="${movie.image}">
`;

div.onclick = function(){

document.getElementById("movie-title").innerText = movie.title;
document.getElementById("movie-desc").innerText = movie.desc;

}

movieRow.appendChild(div);

});


function playMovie(){

alert("Playing Movie 🎬");

}