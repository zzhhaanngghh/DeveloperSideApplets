<template>
	<view :class="showCheckbox ? 'active item':'item'">
		<view class="pix-box" @click="goDetail(item)">
			<image :src="getSrc(item.images)" class="pix"></image>
			<view class="buttom">
				<text class="photographer">拍摄者：{{item.photographer}}</text>
				<text class="date">{{item.createTime}}</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			item: Object,
			showCheckbox: {
				type: Boolean,
				default: false
			},
		},
		name: "data-checked-item",
		data() {
			return {};
		},
		methods: {
			getSrc(ids) {
				if (ids == null || typeof ids == undefined)
					return
				let idArray = ids.split(',')
				let id = idArray[0]
				if ((typeof id) != undefined && id != '') {
					let _src = uni.$http.baseURL + '/file/download?fileId=' + id
					return _src
				}
			},
			goDetail(item) {
				let _item = encodeURIComponent(JSON.stringify(item))
				let _url = '/mainpkg/project_question_detail/project_question_detail?item='
				uni.navigateTo({
					url: _url + _item
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.item {
		width: 100%;
		margin-top: 40rpx;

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

	.active {
		width: 92% !important
	}
</style>
