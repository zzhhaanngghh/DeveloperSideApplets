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
		updated() {
			console.log(this.nodeList)
			this.getData()
		},
		beforeCreate() {
			console.log('实例开始初始化');
			console.log(this.all)
			console.log(this.nodeList())
		},
		created() {
			console.log('组件初始化完成');
		},
		beforeMount() {
			console.log('准备开始挂在页面元素');
		},
		mounted() {
			console.log('组件挂在完成');
		},
		beforeUpdate() {
			console.log('数据发生变化');
		},
		updated() {
			console.log('数据渲染完成');
		},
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
