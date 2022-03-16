<template>
	<view class="pro_progress">
		<view class="title" @click="goToProgress()">
			<text>近7天 · 全部 ></text>
		</view>
		<view class="pixs">
			<view class="pix-box">
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<view class="buttom">
					<text class="photographer">拍摄者：赵四</text>
					<text class="date">各单体楼栋...11/21 15:27</text>
				</view>
			</view>
			<view class="pix-box">
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<view class="buttom">
					<text class="photographer">拍摄者：赵四</text>
					<text class="date">各单体楼栋...11/21 15:27</text>
				</view>
			</view>
			<view class="pix-box">
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<view class="buttom">
					<text class="photographer">拍摄者：赵四</text>
					<text class="date">各单体楼栋...11/21 15:27</text>
				</view>
			</view>
			<view class="pix-box">
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<view class="buttom">
					<text class="photographer">拍摄者：赵四</text>
					<text class="date">各单体楼栋...11/21 15:27</text>
				</view>
			</view>
		</view>

		<view class="sticky">
			<image src="/static/plus-circle-fill.png" class="add-btn" @click="tapFab()"></image>
		</view>
		<u-popup :show="show" mode="right" @close="close" @open="open">
			<view class="popup-content">
				<view class="base-content">
					<text>时间筛选</text>
					<view class="taglist">
						<!-- 单选 -->
						<view class="tag" v-for="(item, index) in timeRadios" :key="index">
							<u-tag :text="item.text" :plain="!item.checked" type="error" :name="index"
								@click="radioClick" shape="circle">
							</u-tag>
						</view>
					</view>
				</view>
				<view class="base-content">
					<text>分类筛选</text>
					<view class="taglist">
						<!-- 单选 -->
						<view class="tag" v-for="(item, index) in sortRadios" :key="index">
							<u-tag :text="item.text" :plain="!item.checked" type="error" :name="index"
								@click="sortRadiosClick" shape="circle">
							</u-tag>
						</view>
					</view>
				</view>
				<view class="btns">
					<button class="btn reset" text="重置">重置</button>
					<button class="btn agree" type="error" text="确认">确认</button>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	export default {
		name: "project-progress",
		data() {
			return {
				show: false,
				timeRadios: [{
						checked: true,
						text: '今天'
					},
					{
						checked: false,
						text: '近7天'
					},
					{
						checked: false,
						text: '近一个月'
					},
					{
						checked: false,
						text: '近半年'
					},
					{
						checked: false,
						text: '全部'
					}
				],
				sortRadios: [{
						checked: true,
						text: '园林景观'
					},
					{
						checked: false,
						text: '屋面工程'
					},
					{
						checked: false,
						text: '地下室'
					},
					{
						checked: false,
						text: '市政管网'
					},
					{
						checked: false,
						text: '首层大堂'
					}, {
						checked: false,
						text: '公共走...'
					}
				],
			};
		},
		methods: {
			tapFab() {
				this.show = true
			},
			open() {
				//init popup content
				// console.log('open');
			},
			close() {
				this.show = false
				// console.log('close');
			},
			sortRadiosClick(name) {
				this.sortRadios.map((item, index) => {
					item.checked = index === name ? true : false
				})
			},
			radioClick(name) {
				this.timeRadios.map((item, index) => {
					item.checked = index === name ? true : false
				})
			},
			goToProgress() {
				uni.navigateTo({
					url: '/mainpkg/project_progress_detail/project_progress_detail'
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.pro_progress {
		.title {
			margin-top: 20rpx;
			margin-left: 30rpx;
		}

		.pixs {
			display: flex;
			flex-wrap: wrap;

			.pix-box {
				display: flex;
				flex-direction: column;
				justify-content: flex-start;
				margin: 30rpx 0 0 30rpx;
				background: #FFFFFF;
				width: 335rpx;
				height: 345rpx;
				border-radius: 20rpx;

				.pix {
					width: 335rpx;
					height: 335rpx;
				}

				.buttom {
					width: 335rpx;
					height: 100rpx;
					display: flex;
					flex-direction: column;
					padding-left: 20rpx;
					padding-bottom: 17rpx;

					.photographer {
						margin-top: 18rpx;
						font-size: 28rpx;
						font-weight: 500;
						color: #333333;
					}

					.date {
						margin-top: 16rpx;
						font-size: 24rpx;
						font-weight: 500;
						color: #999999;
					}
				}

			}
		}
	}

	.sticky {
		position: fixed;
		bottom: 60rpx;
		right: 50rpx;
		z-index: 100;

		.add-btn {
			width: 80rpx;
			height: 80rpx;
			border-radius: 50%;
			background-color: #FFF;
			// text-align: center;
		}
	}

	.popup-content {
		width: 460rpx;
		display: flex;
		flex-direction: column;
		// align-items: center;
		// justify-content: center;
		padding: 30rpx;
		background-color: #fff;
		border: 2rpx solid #efefef;

		.base-content {
			margin-top: 28rpx;
			padding: 20rpx;

			.taglist {
				display: flex;
				flex-flow: wrap;
				align-items: center;
				flex-direction: row;

				.tag {
					margin: 20rpx 20rpx 10rpx 0;
					// width: 120rpx;
					// border-radius: 28rpx;
					// color: #FFFFFF;
				}
			}
		}

		.btns {
			position: fixed;
			display: flex;
			flex-direction: row;
			bottom: 40rpx;
			align-items: center;
			border-radius: 20rpx;
			// border: 1rpx solid #EC4C42;

			.btn {
				width: 220rpx;
				border: 1px solid #EC4C42;
			}

			.agree {
				background: linear-gradient(0deg, #E93423 0%, #FB6858 100%);
				border-radius: 0rpx 33rpx 33rpx 0rpx;
			}

			.reset {
				border-radius: 33rpx 0rpx 0rpx 33rpx;
				color: #EC4C42;
			}
		}
	}
</style>
