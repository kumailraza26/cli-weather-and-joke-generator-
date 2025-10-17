import https from 'https';
const url = "https://official-joke-api.appspot.com/random_joke"
const getjoke = () =>{
let data = '';
  https.get(url, (response)=>{
response.on('data',(kum)=>{
data+=kum;
})
response.on('end',()=>{
    const joke = JSON.parse(data);
    console.log(joke.setup);
    console.log(joke.punchline);
})
response.on('error',(err)=>{
console.log("Error: ", err.message);
})
  })
}
getjoke();