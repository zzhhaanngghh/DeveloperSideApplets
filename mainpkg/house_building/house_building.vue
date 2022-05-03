<template>
	<view class="house-list">
		<view v-for="(houses , i ) in housesList" :key="i" @click="gotoDetail(houses)">
			<houses-list-item :houses="houses"></houses-list-item>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				//请求参数对象
				// queryObj: {
				// 	"pageNum": 1.,
				// 	"pageSize": 10,
				// 	"queryBean": {},
				// },
				housesList: [],
				// total: 0,
				//是否正在请求数据
				isLoading: false
			};
		},
		onLoad(options) {
			// this.queryObj.queryBean = options.queryBean || {}
			this.getHouseList()
		},
		methods: {
			//获取房屋列表数据
			async getHouseList(cb) {
				this.isLoading = true
				const {
					data
				} = await uni.$http.post(uni.$http.baseURL + '/userEstateMap/getByQuery', {
					estateType: '1',
					roleId: "3",
					userId: uni.getStorageSync('userId')
				})
				console.log(data)
				if (data.body.length != 0) {
					this.housesList = data.body
				}
				this.isLoading = false
				//数据请求完毕，使用回调关闭下拉刷新
				cb && cb()
				// if (res.meta.status !== 200) return uni.$showMsg()

				// this.total = res.body.totalSize

			},
			//触底事件
			// onReachBottom() {
			// 	//判断是否还有下条数据
			// 	// if (this.queryObj.pageSize * this.queryObj.pageNum >= this.total) return uni.$showMsg('已加载完所有数据！')
			// 	//节流
			// 	// if (this.isLoading) return
			// 	// this.queryObj.pageNum += 1
			// 	this.getHouseList()
			// },
			//下拉刷新时间
			onPullDownRefresh() {
				// this.queryObj.pageNum = 1
				// this.total = 0
				this.isLoading = false
				this.housesList = []
				this.getHouseList(() => uni.stopPullDownRefresh())
			},
			//点击跳转到商品详情页
			gotoDetail(item) {
				let node = item
				let _node = encodeURIComponent((JSON.stringify(node)))
				uni.navigateTo({
					url: '/homepkg/house_zone_detail/house_zone_detail?item=' + _node
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.house-list {
		padding-top: 20rpx;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}
</style>
