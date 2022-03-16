const http = uni.$u.http


// get请求，获取菜单，注意：get请求的配置等，都在第二个参数中，详见前面解释
const getMenu = (data) => http.get('/ebapi/public_api/index', data)
//用户登录
const postLogin = (params, config = {}) => http.post('/user/login', params, config)

// const postLogin = (params, config = {}) => http.post('/user/login', params, config)


export  {
	postLogin
}
