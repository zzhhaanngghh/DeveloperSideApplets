<template>
	<view>
		<u-navbar @leftClick=''>
			<view slot="left">
				<view class="nav-content">
					<text class="selected-text">{{ building }}</text>
					<u-icon name="arrow-down"></u-icon>
				</view>
			</view>
		</u-navbar>
		<view class="all">
			<view class="container">
				<view class="pix-container" @click="goto('/mainpkg/public_building/public_building')">
					<view class="tip">
						<text class="title">公建芯造</text>
						<text class="area">建筑面积：{{}} m^2</text>
					</view>

					<image src="/static/red.png" class="pix"></image>
				</view>
				<view class="pix-container" @click="goto('/mainpkg/house_building/house_building')">
					<view class="tip">
						<text class="title">房屋芯造</text>
						<text class="area">建筑面积：{{}} m^2</text>
					</view>
					<image src="/static/blue.png" class="pix"></image>
				</view>
			</view>
			<!-- 底部关注卡 -->
			<view class="follow">
				<image src="/static/logo.png" class="logo"></image>
				<view class="content">
					<text class="name">公众号名称：</text>
					<text class="summary">公众号简介</text>
				</view>
				<button type="default" class="follow-me">关注</button>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		onLoad() {
			this.getUserInfo()
		},
		data() {
			return {
				building: '轻松之都'
			};
		},
		methods: {
			async getUserInfo() {
				const {
					data: res
				} = await uni.$http.get(uni.$http.baseURL + '/user/getUserInfo')
				if (res.message === '成功') {
					// this.userInfo = res.body
					uni.setStorageSync('avator', res.body.headerUrl)
					uni.setStorageSync('phone', res.body.phone)
					uni.setStorageSync('userId', res.body.userId)
					uni.setStorageSync('userName', res.body.userName)
					uni.setStorageSync('roleId', res.body.roleId)
					console.log("获取用户信息成功")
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

<style lang="scss" scoped>
	.left {
		.building {
			display: flex;
			flex-direction: row;
			align-items: center;
			justify-content: flex-start;
			width: 160rpx;
			margin-left: 4rpx;
		}
	}

	.all {
		display: flex;
		flex-direction: column;
		padding: 30rpx;

		.container {
			margin-top: 160rpx;
			display: flex;
			flex-direction: row;
			justify-content: space-around;

			.pix-container {
				.tip {
					position: absolute;
					display: flex;
					flex-direction: column;
					color: #FFFFFF;
					margin-top: 75rpx;
					margin-left: 30rpx;

					.title {
						font-size: 48rpx;
						font-weight: bold;
					}

					.area {
						margin-top: 20rpx;
						font-size: 24rpx;
						font-weight: 500;
					}
				}

				.pix {
					width: 335rpx;
					height: 260rpx;
				}
			}
		}

		.follow {
			position: absolute;
			bottom: 20rpx;
			width: 690rpx;
			height: 200rpx;
			background: #FFFFFF;
			border-radius: 20rpx;
			display: flex;
			flex-direction: row;
			align-items: center;

			.logo {
				width: 89rpx;
				height: 109rpx;
				margin-left: 56rpx;
			}

			.content {
				display: flex;
				flex-direction: column;
				margin-left: 60rpx;
				color: #333333;

				.name {
					align-items: flex-start;
					font-size: 30rpx;
					font-weight: bold;
				}

				.summary {
					align-items: flex-end;
					font-size: 24rpx;
					font-weight: 500;
				}

			}

			.follow-me {
				font-size: 24rpx;
				font-weight: 500;
				margin-right: 20rpx;
				width: 120rpx;
				color: #FFFFFF;
				background: linear-gradient(90deg, #E93423 0%, #FB6858 100%);
				border-radius: 22rpx;
			}
		}
	}

	.nav-content {
		display: inline-flex;
		flex-direction: row;
	}
</style>
