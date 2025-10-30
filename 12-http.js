// const http = require('http')

// const server = http.createServer((req, res) => {
//     if (req.url === '/') {
//       res.end('Welcome to our home page')
//     }
//     if (req.url === '/about') {
//       res.end('Here is our short history')
//     }
//     res.end(`
//     <h1>Oops!</h1>
//   <p>We can't seem to find the page you are looking for</p>
//   <a href="/">back home</a>
//     `)
  // ###################################
  // ###################################
  //
  //  IF YOU GET ERRORS WHILE USING ABOVE SETUP,
  // SWITCH TO IF, ELSE IF, ELSE (BELOW)
  // WE COVER THE CAUSE, LATER IN EXPRESS TUTORIAL
  // if (req.url === '/') {
  //   res.end('Welcome to our home page')
  // } else if (req.url === '/about') {
  //   res.end('Here is our short history')
  // } else {
  //   res.end(`
  //   <h1>Oops!</h1>
  //   <p>We can't seem to find the page you are looking for</p>
  //   <a href="/">back home</a>
  //   `)
  // }
//})

const http = require('http')

const server = http.createServer((req, res) => {
  const url = req.url
  // home page
  if (url === '/') {
    res.writeHead(200, { 'content-type': 'text/html' })
    res.write('<h1>home page</h1>')
    res.end()
  }
  // about page
  else if (url === '/about') {
    res.writeHead(200, { 'content-type': 'text/html' })
    res.write('<h1>about page</h1>')
    res.end()
  }
  // 404
  else {
    res.writeHead(404, { 'content-type': 'text/html' })
    res.write('<h1>page not found</h1>')
    res.end()
  }
})

server.listen(5000)
