<template>
	<view>
		<view class="container">
			<text class="label">当前项目</text>
			<view class="top">
				<u-cell :title="selected_item"></u-cell>
			</view>
			<view class="bottom">
				<text class="label">其他项目</text>
				<view class="list" v-for="(item, index) in project_list" :key="index">
					<u-cell :title="item.floorName"></u-cell>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				selected_item: "",
				project_list: [],
			};
		},
		onLoad() {
			this.init();
		},
		methods: {
			async init() {
				this.selected_item = uni.getStorageSync('selectedEstate')
				console.log(this.selected_item)
				const {
					data
				} = await uni.$http.post(uni.$http.baseURL + '/userEstateMap/getByQuery', {
					estateType: 2,
					roleId: "3",
					userId: uni.getStorageSync('userId')
				})
				console.log(data)
				if (data.status == 0) {
					if (data.body.length != 0) {
						let all = data.body;
						let _t = []
						for (let i = 0; i < all.length; i++) {
							if (this.selected_item != all.businessRealEstateVO.floorName) {
								_t.push(all[i].businessRealEstateVO)
							}
						}
						this.project_list = _t
					}
				} else {
					uni.$showMsg(data.message)
				}

			},
		},
	};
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
			background-color: #ffffff;
		}

		.list {
			margin-top: 20rpx;
			background-color: #ffffff;
			border-radius: 20rpx;
		}
	}
</style>
