<template>
	<view class="pro_progress">
		<view class="title" @click="tapFab()">
			<text>近7天 · 全部 ></text>
		</view>
		<view class="pixs">
			<view class="pix-box" @click="goToProgress()">
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<view class="buttom">
					<text class="photographer">拍摄者：赵四</text>
					<text class="date">各单体楼栋...11/21 15:27</text>
				</view>
			</view>
			<view class="pix-box" @click="goToProgress()">
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<view class="buttom">
					<text class="photographer">拍摄者：赵四</text>
					<text class="date">各单体楼栋...11/21 15:27</text>
				</view>
			</view>
			<view class="pix-box" @click="goToProgress()">
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<view class="buttom">
					<text class="photographer">拍摄者：赵四</text>
					<text class="date">各单体楼栋...11/21 15:27</text>
				</view>
			</view>
			<view class="pix-box" @click="goToProgress()">
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<view class="buttom">
					<text class="photographer">拍摄者：赵四</text>
					<text class="date">各单体楼栋...11/21 15:27</text>
				</view>
			</view>
		</view>

		<right-popup-query :show="show" @click="query" :bottomRadios.sync="sortRadios" :topRadios.sync="timeRadios"
			:bottomTitle="bottomTitle"></right-popup-query>
	</view>
</template>

<script>
	import _utils from "@/common/_utils.js"

	export default {
		name: "project-progress",
		mounted() {
			this.init()
		},
		data() {
			return {
				show: false,
				bottomTitle: '分类筛选',
				queryTime: '',
				queryPoint: '',
				columns: [],
				showPicker: false,
				title: '公建芯造',
				progressData: [],
				timeRadios: [],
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
			//初始化数据，有数据时候默认选中项目一的数据
			init() {
				console.log('init')
				this.timeRadios = _utils.backTimeArray()
				console.log( _utils.backTimeArray())
				//TODO:初始化数据
				//获取进度列表，得到数组并将每个数组的imag[0],拼接成新的图片
				let _params = {}
				this.queryTime = this.timeRadios[0].text
				this.queryPoint = this.sortRadios[0].text
				_params.queryEndTime = this.timeRadios[0].time.queryEndTime
				_params.queryStartTime = this.timeRadios[0].time.queryStartTime
				_params.rootPartId = this.sortRadios[0].rootPartId
				_params.estateId = this.estateId
				this.paramsData = _params
				// this.fectchProgress(_params)
			},
			tapFab() {
				this.show = true
			},
			query(data) {
				let _params = {}
				_params.queryEndTime = data[0].queryEndTime
				_params.queryStartTime = data[0].queryStartTime
				_params.rootPartId = data[1].rootPartId
				_params.estateId = this.estateId
				if (this.currentSubsection === 0) {
					this.fectchProgress(_params)
				} else {
					// partId
					// estateId
					// statusList
					let _note
					this.fetchNote(_note)
				}
				this.show = false
				console.log(data)
			},
			close() {
				this.show = false
				// console.log('close');
			},
			async fetchNote(requestParams) {
				const {
					data
				} = await uni.$http.post(uni.$http.baseURL + '/estateChronicleEvent/getList', requestParams)
				if (data.status === 0) {
					this.paramsData = requestParams
					let pixs = []
					if (this.currentSubsection === 1) {
						//处理右侧数据
						let _list = data.body
						this.paramsData._list = _list
						for (let i = 0; i < _list.length; i++) {
							if (_list[i].images.length != 0) {
								let item = uni.$http.baseURL + '/file/download?fileId=' + _list[i].images[0]
								pixs.push(item)
							}
						}
						//添加拍摄者其他信息
						// this.imagelist = pixs
					} else {
						//处理右侧数据
					}
				} else {
					uni.showToast({
						title: data.message,
						icon: "error"
					})
					return
				}
				//fake date
				this.progressData.push({
					key: new Date()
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
