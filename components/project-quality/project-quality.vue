<template>
	<view class="container">
		<!-- <owner-echart></owner-echart> -->
		<view class="charts-box">
			<qiun-data-charts type="column" :chartData="chartsDataColumn" :echartsH5="true" :echartsApp="true" />
		</view>
		<view class="tab-content">
			<!-- 为空数据时候 -->
			<u-empty v-show="true" text="暂无记录~" icon="/static/nodata.png" marginTop="166rpx" width="200rpx"
				height="131rpx">
			</u-empty>
		</view>
	</view>
</template>

<script>
	//下面是演示数据，您的项目不需要引用，数据需要您从服务器自行获取
	import demodata from '@/mockdata/demodata.json';
	export default {
		name: "project-quality",
		data() {
			return {
				chartsDataColumn: {},
			};
		},
		onReady() {
			// setTimeout(() => {
				// this.getServerData();
			// }, 1000);
		},
		methods: {
			getServerData() {

				//因部分数据格式一样，这里不同图表引用同一数据源的话，需要深拷贝一下构造不同的对象
				//开发者需要自行处理服务器返回的数据，应与标准数据格式一致，注意series的data数值应为数字格式

				let tmpColumn3 = JSON.parse(JSON.stringify(demodata.Column));
				//series.linearGradient代表渐变色：
				//前4个参数用于配置渐变色的起止位置, 这4个参数依次对应右/下/左/上四个方位. 而0 0 0 1则代表渐变色从正上方开始；
				//第5个参数为数组, 用于配置颜色的渐变过程. 每一项为一个对象, 包含offset和color两个参数. offset的范围是0 ~ 1, 用于表示位置
				tmpColumn3.series[0].linearGradient = [0, 0, 0, 1, [{
					offset: 0,
					color: '#0EE2F8'
				}, {
					offset: 1,
					color: '#1890FF'
				}]];
				tmpColumn3.series[1].linearGradient = [0, 0, 0, 1, [{
					offset: 0,
					color: '#2BDCA8'
				}, {
					offset: 1,
					color: '#91CB74'
				}]];
				this.chartsDataColumn = tmpColumn3;

			},
			complete(e) {
				console.log("渲染完成事件", e);
			},
			getIndex(e) {
				console.log("获取点击索引事件", e);
			}

		}
	}
</script>

<style lang="scss" scoped>
	.charts-box {
		width: 100%;
		height: 300rpx;
	}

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
