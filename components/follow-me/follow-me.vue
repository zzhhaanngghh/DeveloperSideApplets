<template>
	<view>
		<view class="follow-me" v-if="showFollowCard">
			<image src="/static/logo.png" class="logo"></image>
			<view class="content">
				<text class="name">公众号名称：</text>
				<text class="summary">公众号简介</text>
			</view>
			<button type="default" class="follow" @click="followWechat">关注</button>
		</view>
	</view>
</template>

<script>
	export default {
		name: "follow-me",
		data() {
			return {
				showFollowCard: true,

			};
		},
		methods: {
			followWechat() {
				this.showFollowCard = false
				uni.navigateTo({
					url: "/minepkg/follow/follow"
				})
				//跳转到关注公众号
			},
		}
	}
</script>

<style lang="scss" scoped>
	.follow-me {
		height: 200rpx;
		background: #FFFFFF;
		margin: 20rpx 0 0 0;
		width: 690rpx;
		border-radius: 20rpx;
		border: 2rpx solid #efefef;
		display: flex;
		flex-direction: row;
		height: 200rpx;
		align-items: center;

		.logo {
			margin-left: 35rpx;
			width: 89rpx;
			height: 109rpx;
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

		.follow {
			font-size: 24rpx;
			font-weight: 500;
			margin-right: 20rpx;
			width: 120rpx;
			color: #FFFFFF;
			background: linear-gradient(90deg, #E93423 0%, #FB6858 100%);
			border-radius: 22rpx;
		}
	}
</style>
