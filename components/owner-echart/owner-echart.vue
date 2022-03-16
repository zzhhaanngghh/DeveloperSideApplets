<template>
	<view id="echart-container">
		<view class="tips">
			<u-badge :isDot="true" type="error"></u-badge>
			<text>总工程数：45</text>
			<u-badge :isDot="true" type="error"></u-badge>
			<text>施工中数：25</text>
			<u-badge :isDot="true" type="success"></u-badge>
			<text>完工数：20</text>
		</view>
		<view class="charts-box">
			<qiun-data-charts type="column" :chartData="chartData" :echartsApp="true" :disableScroll="true"
				background="none" />
		</view>
	</view>
</template>

<script>
	export default {
		name: "owner-echart",
		data() {
			return {
				chartData: {
					"categories": [
						"10%",
						"20%",
						"30%",
						"40%",
						"50%",
						"60%",
						"70%",
						"80%",
						"90%",
						"100%"
					],
					"series": [{
						"name": "目标值",
						"data": [
							5,
							6,
							3,
							13,
							4,
							18,
							27,
							21,
							24,
							28
						]
					}]
				},
			};
		}
	}
</script>

<style lang="scss" scoped>
	#echart-container {
		background-color: #FFFFFF;
		height: 460rpx;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		border-radius: 20rpx;
		border: 1rpx solid #efefef;

		.tips {
			display: flex;
			flex-direction: row;
			justify-content: space-around;
			align-items: center;
			color: #333333;
			font-size: 24rpx;
		}

		/* 请根据需求修改图表容器尺寸，如果父容器没有高度图表则会显示异常 */
		.charts-box {
			margin-top: 40rpx;
			width: 100%;
			height: 300rpx;
		}
	}
</style>
