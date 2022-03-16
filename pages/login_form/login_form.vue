<template>
	<view>
		<form @submit="formSubmit" @reset="formReset" class="register-form-container">
			<view class="avatar">
				<u-upload @afterRead="afterRead" name="1" :maxCount="1" :previewFullImage="false"
					class="uploadAvator">
					<u-avatar :src="avator" size="204" class="avatorimg" mode="widthFix"></u-avatar>
				</u-upload>
				<image src="/static/avator_icons/pix-small.png" class="slot-icon"></image>
			</view>
			<view class="form-item">
				<image src="/static/login_form_icons/phone.png" class="icon"></image>
				<input class="form-input" name="phone" type="number" placeholder="请输入手机号" />
			</view>
			<view class="form-item">
				<image src="/static/login_form_icons/pwd.png" class="icon"></image>
				<input class="form-input" name="password" password placeholder="请输入密码" />
			</view>
			<view class="form-item">
				<button class="form-btn" form-type="submit">登录</button>
			</view>
		</form>
	</view>
</template>

<script>
	import store from '@/store/store.js'
	export default {
		data() {
			return {
				phone: '',
				password: '',
				formData: {}
			};
		},
		methods: {
			// 新增图片
			async afterRead(event) {
				console.log(event)
				const result = await this.uploadFilePromise(event.file.url)
				const temp = JSON.parse(result)
				const avatorSrc = uni.$http.baseURL + '/file/download?fileId=' + temp.body.fileId
				store.dispatch('user/setAVATOR', avatorSrc)
				this.avator = avatorSrc
			},
			uploadFilePromise(url) {
				return new Promise((resolve, reject) => {
					let a = uni.uploadFile({
						url: 'https://note.zjut.club/file/upload', // 仅为示例，非真实的接口地址
						filePath: url,
						name: 'file',
						formData: {
							'fileType': 1
						},
						success: (res) => {
							setTimeout(() => {
								resolve(res.data)
							}, 1000)
						}
					});
				})
			},
			isBlank(str) {
				return (str === '' || str.trim() === '')
			},
			formSubmit(e) {
				const formData = e.detail.value
				console.log(formData)
				if (this.isBlank(formData.password) || this.isBlank(formData.phone)) {
					return uni.$showMsg('输入参数不能为空', 'error')
				}
				formData.userName = ''
				formData.userType = '1'
				formData.wxId = uni.getStorageSync('openId')
				
				this.fecthData(formData)
				this.getUserInfo()
				uni.switchTab({
					url: "/pages/home/home"
				})
			},
			async getUserInfo() {
				const {
					data: res
				} = await uni.$http.get(uni.$http.baseURL + '/user/getUserInfo')
				if (res.message === '成功') {
					this.userInfo = res.body
					uni.setStorageSync('avator', res.body.headerUrl)
					uni.setStorageSync('phone', res.body.phone)
					uni.setStorageSync('userId', res.body.userId)
					uni.setStorageSync('userName', res.body.userName)
					uni.setStorageSync('roleId', res.body.roleId)
					console.log("获取用户信息成功")
				}
			
			},
			async fecthData(form) {
				const {
					data: res
				} = await uni.$http.post(uni.$http.baseURL + '/user/login', form)
				console.log(res.body.authCode)
				uni.setStorageSync('authCode', res.body.authCode)
				if (re.message === '成功') {
					// store.dispatch('user/setAuthCODE',res.body.authCode)
				} else {
					return uni.$showMsg()
				}

			}
		}
	}
</script>

<style lang="scss" scoped>
	.avatar {
		margin-left: 273rpx;
		margin-right: 273rpx;
		margin-top: 150rpx;
		display: flex;
		justify-content: flex-end;
		align-items: flex-end;
		
		.avatorimg {
			width: 204rpx;
			height: 204rpx;
		}
		
		.slot-icon {
			height: 50rpx;
			width: 50rpx;
			margin-right: 7rpx;
			margin-bottom: 22rpx;
			position: absolute;
		}
	}

	.form-item {
		display: flex;
		flex-direction: column;

		.icon {
			position: absolute;
			height: 30rpx;
			width: 22rpx;
			margin-top: 28rpx;
			margin-left: 30rpx;
		}

		margin-top: 40rpx;
		padding-left: 95rpx;
		padding-right: 95rpx;

		.form-input {
			padding-left: 60rpx;
			margin-bottom: 40rpx;
			height: 88rpx;
			background: #FFFFFF;
			box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);
			border-radius: 44rpx;
		}

		.form-btn {
			color: #FFFFFF;
			height: 88rpx;
			width: 100%;
			margin-top: 30rpx;
			background: linear-gradient(90deg, #E62129 0%, #BA000A 100%);
			box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);
			border-radius: 44rpx;
		}
	}
</style>
