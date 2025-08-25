const jsonServer = require('json-server')

const imgServer = jsonServer.create()

const middleware = jsonServer.defaults()

const router = jsonServer.router('data.json')

imgServer.use(middleware)

imgServer.use(router)

const PORT = 4000 || process.env.PORT

imgServer.listen(PORT,()=>{
    console.log(`Server succesfully running at PORT: ${PORT}`);
})

