<template>
	<view class="container">
		<image src="/static/logo.png" class="logo"></image>
		<u-action-sheet :show="isShow" @close="()=>isShow=false" title="隐私权限声明" :round="10" class="statement"
			:closeOnClickOverlay="false">
			<u-parse :content="statementData"></u-parse>
			<view class="btns">
				<navigator class="btn-exit" open-type="exit" target="miniProgram">不同意并退出</navigator>
				<button class="btn" @click="agreeBtn()">同意并继续</button>
			</view>
		</u-action-sheet>
		<view class="form-item">
			<button class="form-btn" open-type="getPhoneNumber" @getphonenumber="decryptPhoneNumber"> 微信一键登录</button>
		</view>
	</view>
</template>

<script>
	import store from '@/store/store.js'
	import _constant from "@/common/constant.js"
	export default {
		data() {
			return {
				isShow: false,
				statementData: "",
				checkout: false,
				showModal: false,
				title: '',
				agree: false,
				startTime: null,
				code: null
			};
		},
		onLoad() {
			// 初始化声明协议
			this.setStatementData(_constant.privacyTreatyId);
		},
		onReady() {
			this.isShow = true
		},
		onShow() {
			if (!this.checkOpenId()) {
				this.checkCode()
			}
			console.log('show')
		},
		methods: {
			agreeBtn() {
				this.checkCode()
				this.isShow = false
			},
			//获取登录临时code
			getCode() {
				let _this = this
				let time = new Date()
				this.startTime = time.getTime()
				console.log(this.startTime)
				uni.login({
					onlyAuthorize: true,
					success(e) {
						console.log('获取的code：' + e.code);
						_this.code = e.code

					}
				})
			},
			//判断code是否过期
			checkCode() {
				let end = new Date()
				let endms = end.getTime()
				let result = endms - this.startTime
				console.log('result:' + result)
				//超时5分钟重新获取令牌
				if (result > 300000) {
					this.getCode()
					let _this = this
					uni.$u.sleep(1000).then(() => {
						_this.setOpenId()
					})
				} else {
					this.setOpenId()
				}
			},
			//判断OpenId是否存在
			checkOpenId() {
				let _openId = uni.getStorageSync('openId')
				if (typeof _openId == 'string' && _openId != '') {
					return true
				} else {
					return false
				}
			},
			//获取并存储openId
			async setOpenId() {
				//判断是否存储openId
				if (this.checkOpenId()) {
					return
				}
				const {
					data: res
				} = await uni.$http.get(uni.$http.baseURL + '/user/getOpenId', {
					code: this.code
				})
				if (res.status === 0) {
					// store.dispatch('user/setOpenID', res.body)
					uni.setStorageSync('openId', res.body)
				} else {
					uni.$showMsg(res.message)
				}
			},
			//获取手机号码
			async decryptPhoneNumber(e) {
				let sendData = {}
				if (e.detail.errMsg == 'getPhoneNumber:ok') {
					sendData.iv = e.detail.iv
					sendData.encryptedData = e.detail.encryptedData
				}
				let _this = this
				wx.login({
					success(res) {
						if (res.code) {
							//发起网络请求
							sendData.code = res.code
							let _url = uni.$http.baseURL + '/user/getPhoneByCode3'
							wx.request({
								url: _url,
								data: sendData,
								success(res) {
									console.log(res.data.body)
									uni.setStorageSync('phone', res.data.body)
									_this.tryLogin()
								},
								fail(res) {
									uni.$showMsg(res.data.message)
								}
							})
						} else {
							console.log('登录失败！' + res.errMsg)
						}
					}
				})

				// const {
				// 	data: res
				// } = await uni.$http.get(uni.$http.baseURL + '/user/getPhoneByCode3', sendData)
				// console.log(res.body)
				// if (res.status == 0) {
				// 	console.log(res.body)
				// 	uni.setStorageSync('phone', res.body)
				// 	this.tryLogin()
				// } else {
				// 	uni.$showMsg(res.message)
				// }
			},
			//尝试登录获取状态
			async tryLogin() {
				const {
					data: res
				} = await uni.$http.get(uni.$http.baseURL + '/developer/getDeveloperInfoByWxId', {
					wxId: uni.getStorageSync('openId')
				})
				if (res.status == 0) {
					//未注册或者未通过审核时跳转至提交信息页面
					if (res.body == null || res.body.status != 2) {
						uni.navigateTo({
							url: '/pages/login_form/login_form'
						})
					} else {
						//自动登录
						this.login(res.body)
					}
					// let les = {
					// 	// "userName": "测试",
					// 	"phone": "15001988966",
					// 	"wxId": "ojzfk4pS6IIQBKYR2SBEJzq0BZpY",
					// 	"password": "15001988966",
					// 	"roleId": "3",
					// }
					// this.login(les)
				} else {
					uni.$showMsg(res.message)
				}
			},
			async login(_para) {
				let _push_form = {}
				_push_form.wxId = _para.wxId
				_push_form.userType = '3'
				_push_form.phone = _para.phone
				_push_form.password = _para.password
				const {
					data: res
				} = await uni.$http.post(uni.$http.baseURL + '/developer/login', _push_form)
				if (res.status == 0) {
					if (res.body == null) {
						uni.$showMsg('获取authcode为null，登录失败！')
						return false
					}
					uni.setStorageSync('authCode', res.body)
					uni.switchTab({
						url: "/pages/home/home"
					})
				} else {
					uni.$showMsg(res.message)
				}
			},
			//初始化声明协议
			async setStatementData(id) {
				const {
					data: res
				} = await uni.$http.get(uni.$http.baseURL + '/user/userAgreement', {
					agreeId: id
				})
				if (res.status == 0) {
					this.statementData = res.body.text
					console.log(res)
				} else {
					uni.$showMsg(res.message)
				}
			},
			goto(url) {
				uni.navigateTo({
					url: url
				})
			}
		}
	}
</script>

<style lang="scss">
	.container {
		display: flex;
		flex-direction: column;

		.logo {
			height: 211rpx;
			width: 175rpx;
			margin-top: 302rpx;
			margin-left: 287rpx;
		}
	}

	.statement {
		.btns {
			display: flex;
			flex-direction: row;
			// justify-content: space-around;
			padding: 80rpx 45rpx 60rpx 45rpx;

			.btn,
			.btn-exit {
				width: 300rpx;
				height: 80rpx;
				background: #FFFFFF;
				box-shadow: 0rpx 2rpx 10rpx 0rpx rgba(0, 0, 0, 0.18);
				border-radius: 10rpx;
			}

			.btn-exit {
				line-height: 80rpx;
				color: #24C53E;
			}

			.btn {
				background: #24C53E;
				color: #FFFFFF;
			}
		}
	}

	.confirm {
		position: absolute;
		bottom: 114rpx;
		left: 78rpx;
		font-size: 24rpx;
		font-weight: bold;
		color: #333333;

		.font {
			color: #E62029;
		}
	}

	.form-item {
		margin-top: 44rpx;
		padding-left: 50rpx;
		padding-right: 50rpx;
	}

	.form-btn {
		color: #FFFFFF;
		height: 88rpx;
		width: 100%;
		margin-top: 105rpx;
		border: 1rpx solid #E62029;
		border-radius: 44rpx;
		background: linear-gradient(90deg, #E62129 0%, #BA000A 100%);
		box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);
	}
</style>
