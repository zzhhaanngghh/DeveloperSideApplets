<template>
	<view class="container">
		<owner-echart></owner-echart>
		<view class="tab-content">
			<!-- 为空数据时候 -->
			<u-empty v-show="true" text="暂无记录~" icon="/static/nodata.png" marginTop="166rpx" width="200rpx"
				height="131rpx">
			</u-empty>
		</view>
	</view>
</template>

<script>
	export default {
		name: "project-quality",
		data() {
			return {};
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		padding: 20rpx 30rpx;

		.tab-content {
			background-color: #FFFFFF;
			margin-top: 20rpx;
			border-radius: 20rpx;
			border: 1rpx solid #efefef;
			padding: 30rpx;
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;
		}
	}
</style>
