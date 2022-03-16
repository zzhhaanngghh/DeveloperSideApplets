<template>
	<view class="container">
		<image src="/static/login_icons/logo.png" class="logo"></image>
		<u-action-sheet :show="isShow" @close="isShow = false" title="隐私权限声明" :round="10" class="statement">
			<u-parse :content="statementData"></u-parse>
			<view class="btns">
				<u-button class="btn" text="不同意并退出" @click="close()"></u-button>
				<u-button class="btn" type="success" text="同意并继续" @click="agree()"></u-button>
			</view>
		</u-action-sheet>
	</view>
</template>

<script>
	import store from '@/store/store.js'
	import {
		getStatement
	} from '@/config/api.js';
	export default {
		data() {
			return {
				isShow: false,
				statementData: "",
				checkout: false,
			};
		},
		onLoad() {
			// 初始化声明协议
			this.setStatementData();
			this.getCode();
		},
		onReady() {
			this.isShow = true
		},
		methods: {
			//获取用户信息
			getUserInfo() {
				uni.getUserProfile({
					desc: "获取用户信息",
					complete: (res) => {
						if (res.errMsg === "getUserProfile:fail auth deny") return uni.showToast({
							title: "授权失败!",
							duration: 1500,
							icon: "error"
						})
						else {
							store.dispatch('user/setUserName', res.userInfo.nickName)
							this.goto('/pages/login_form/login_form')
						}

						console.log(res.userInfo)
					}
				})
			},
			agree() {
				this.close()
				// 点击确认后，获取用户信息
				this.getUserInfo()
			},
			// 获取一次性code
			getCode() {
				uni.login({
					onlyAuthorize: true,
					success(e) {
						console.log('获取的code：' + e.code);
						store.dispatch('user/setCODE', e.code)
					}
				})
			},
			//初始化声明协议
			async setStatementData() {
				const {
					data: res
				} = await uni.$http.get(uni.$http.baseURL + '/user/userAgreement', {
					agreeId: '123123123124'
				})
				this.statementData = res.body.text
			},
			goto(url) {
				uni.navigateTo({
					url: url
				})
			},
			// 获取openID，验证账号是否存在
			async tranferOpenId(code) {
				const {
					data: res
				} = await uni.$http.get(uni.$http.baseURL + '/user/getOpenId', {
					code: code
				})
				store.dispatch('user/setOpenID', res.body)
				const {
					data: res2
				} = await uni.$http.get(uni.$http.baseURL + '/user/isExist', {
					wxId: res.body
				})
				console.log(res2.body.exist)
			},
			guestInto() {
				this.getCode();
				this.checkout = false
				const code = store.getters['user/code']
				// console.log('设置的code：' + code)
				this.tranferOpenId(code)
			},
			memberInto() {
				this.getCode();
				this.checkout = true
				const code = store.getters['user/code']
				this.tranferOpenId(code)

			},
			close() {
				this.isShow = false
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

			.btn {
				// color: #00da1c;
			}
		}
	}
</style>
