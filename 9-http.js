const http = require('http');

//console.log(http);

const server = http.createServer((request, response) => {
   if(request.url ==='/'){
    response.end('Welcome to my home page');
   }
   if(request.url ==='/about'){
    response.end('This is about me I am so cute ');
   }

   else{
     response.end(`
        <h1> Oops!</h1>
        <p> We can't seem to find the page you are looking for</p>
        <a href="/">back home</a>
        `);
   }
   

})

server.listen(5000);