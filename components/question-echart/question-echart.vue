<template>
	<view id="echart-container">
		
		<view class="charts-box">
			<qiun-data-charts type="column" :chartData="getData()" />
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			all: Number,
			wip: Number,
			ip: Number,
			nodeList: Array
		},
		name: "question-echart",
		methods: {
			getData() {
				if (this.nodeList.length != 0) {
					let x = []
					let wip = []
					let ip = []
					for (let i = 0; i < this.nodeList.length; i++) {
						x.push(this.nodeList[i].name)
						wip.push(this.nodeList[i].notPassCount)
						ip.push(this.nodeList[i].passCount)
					}
					let data = {
						categories: x,
						series: [{
							name: "整改前",
							data: wip,
						}, {
							name: "整改后",
							data: ip
						}]
					}
					return data
				}
			}
		},
		data() {
			return {};
		}
	}
</script>

<style lang="scss" scoped>
	#echart-container {
		background-color: #FFFFFF;
		height: 460rpx;
		// display: flex;
		// flex-direction: column;
		// justify-content: center;
		// align-items: center;
		border-radius: 20rpx;
		border: 1rpx solid #efefef;

		

		/* 请根据需求修改图表容器尺寸，如果父容器没有高度图表则会显示异常 */
		.charts-box {
			margin-top: 40rpx;
			width: 100%;
			height: 300rpx;
		}
	}
</style>
