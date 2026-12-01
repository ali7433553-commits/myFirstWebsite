// API (application programming interface)
// backend , online


// JSON


let data = fetch('https://jsonplaceholder.typicode.com/comments')
.then(card => card.json())
.then(comments => {
    comments.map((demo)=>{
        document.getElementById('main').innerHTML += 
        `

        
    <div class="inner">
        <h1>${demo.name}</h1>
        <h3>${demo.email}</h3>
        <p>${demo.body}</p>
    </div>

        `
    })
})
