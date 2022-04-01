<template>
	<view class="container">
		<!-- 地产切换 -->
		<text class="label">当前项目</text>
		<view class="top">
			<u-cell title="轻松之都"></u-cell>
		</view>
		<view class="bottom">
			<text class="label">其他项目</text>
			<view class="list">
				<u-cell title="爱芯房小区"></u-cell>
				<u-cell title="爱芯房小区"></u-cell>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				selected_item: '',
				project_list: []
			};
		},
		onReady() {
			//初始化获取列表
			this.fetchList()
		},
		methods: {
			async fetchList() {
				// await
			}
		}
	}
</script>

<style lang="scss" scoped>
	.label {
		font-size: 24rpx;
		font-weight: 500;
		color: #999999;
	}

	.container {
		padding: 30rpx;

		.top {
			margin-top: 20rpx;
			border-radius: 20rpx;
			background-color: #FFFFFF;
		}

		.list {
			margin-top: 20rpx;
			background-color: #FFFFFF;
			border-radius: 20rpx;
		}
	}
</style>
