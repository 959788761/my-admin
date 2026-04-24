const jsonServer = require('json-server')
const server = jsonServer.create()
const router = jsonServer.router('db.json')
const middlewares = jsonServer.defaults()

server.use(middlewares)
server.use(jsonServer.bodyParser)

// 强制数字自增ID，永远不会乱码
server.post('/userList', (req, res, next) => {
  const data = router.db.get('userList')
  const maxId = data.value().length ? Math.max(...data.value().map(i => i.id)) : 0
  req.body.id = maxId + 1
  next()
})

server.use(router)
server.listen(3000, () => {
  console.log('Mock服务器已启动: http://localhost:3000')
})