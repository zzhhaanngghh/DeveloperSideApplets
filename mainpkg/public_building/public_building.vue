<template>
	<view class="container" v-if="projectList.length != 0">
		<view class="box" v-for="(project,index) in projectList">
			<view class="pix-container" @click="goto('/mainpkg/public_zone_detail/public_zone_detail')">
				<view class="tip">
					<text class="title">{{project.projectName}}</text>
					<text class="area">建筑面积：{{project.area}} m^2</text>
				</view>
				<image src="/static/one.png" class="pix"></image>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				projectList: {}
			};
		},
		onLoad() {
			this.init()
		},
		methods: {
			async init() {
				const {
					data
				} = await uni.$http.get(uni.$http.baseURL + '/developer/getByBusinessEstateId', {
					businessEstateId: uni.getStorageSync('estateId')
				})
				if (data.status == 0) {
					this.projectList = data.body
				} else {
					uni.$showMsg(data.message)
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
	.container {
		padding: 20rpx 30rpx;

		.box {
			display: flex;
			flex-direction: row;
			justify-content: space-around;

			.pix-container {
				.tip {
					position: absolute;
					display: flex;
					flex-direction: column;
					color: #FFFFFF;
					text-align: center;
					margin-left: 60rpx;
					margin-top: 89rpx;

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

	}
</style>
